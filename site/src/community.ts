import config from "../data/firebase.json";
import { t } from "./i18n.ts";
import { cleanSketch } from "./sketch.ts";
import type { Sketch } from "./toIcon.ts";

/**
 * Los iconos y mensajes que envía la gente. Firebase se descarga del CDN oficial y solo cuando
 * hace falta. La configuración es pública: lo que protege los datos son firebase/firestore.rules.
 *
 * Contra el spam: cada visitante tiene una sesión anónima, y cada envío actualiza limits/{uid} en
 * el mismo lote. Las reglas exigen una pausa entre envíos y un máximo al día.
 */
const SDK = "https://www.gstatic.com/firebasejs/13.2.0";

export type Status = "pending" | "approved" | "rejected";
export type Submission = {
    id: string;
    name: string;
    category: string;
    tags: string[];
    author: string;
    status: Status;
    fills: unknown;
    strokes: unknown;
    /** El icono compilado; lo escribe el admin al aprobar. */
    data?: string;
    note?: string;
    reviewer?: string;
    createdAt?: { toDate(): Date };
};
export type Message = {
    id: string;
    type: string;
    text: string;
    contact: string;
    status: "new" | "read";
    createdAt?: { toDate(): Date };
};
export type User = { uid: string; email: string | null; isAnonymous: boolean };
type Collection = "submissions" | "messages";

export const isEnabled = Boolean(config.projectId && config.apiKey);

/** Segundos entre envíos y máximo al día. Deben coincidir con las reglas. */
const LIMITS = { icon: { gap: 30, day: 20 }, msg: { gap: 30, day: 10 } };

const connect = async () => {
    if (!isEnabled) throw new Error(t("Esta función todavía no está activa."));
    const load = (name: string): Promise<any> => import(/* @vite-ignore */ `${SDK}/firebase-${name}.js`);
    const [app, auth, store] = await Promise.all([load("app"), load("auth"), load("firestore")]);
    const { adminUid, ...options } = config;
    const instance = app.initializeApp(options);
    return { auth, store, session: auth.getAuth(instance), db: store.getFirestore(instance) };
};
let connection: ReturnType<typeof connect> | undefined;
const load = () => connection ??= connect().catch((error) => {
    connection = undefined; // sin conexión, el siguiente intento empieza de cero
    throw error;
});

// Sesión

export const onUser = async (callback: (user: User | null) => void) => {
    const { auth, session } = await load();
    auth.onAuthStateChanged(session, callback);
};

/** Solo el admin entra con correo y contraseña. */
export const signIn = async (email: string, password: string) => {
    const { auth, session } = await load();
    await auth.signInWithEmailAndPassword(session, email, password);
};

export const signOut = async () => {
    const { auth, session } = await load();
    await auth.signOut(session);
};

export const isAdmin = (user: User | null) => Boolean(user && !user.isAnonymous && user.uid === config.adminUid);

/** La sesión anónima de quien envía algo. Se crea la primera vez y el navegador la recuerda. */
const getVisitor = async (): Promise<User> => {
    const { auth, session } = await load();
    await session.authStateReady();
    if (session.currentUser) return session.currentUser;
    try {
        return (await auth.signInAnonymously(session)).user;
    } catch (error) {
        throw new Error((error as { code?: string }).code === "auth/too-many-requests"
            ? t("Demasiados intentos desde tu conexión. Prueba más tarde.")
            : t("No se pudo preparar el envío. Recarga la página."));
    }
};

// Envíos

const send = async (kind: keyof typeof LIMITS, collection: Collection, data: object): Promise<string> => {
    const { store, db } = await load();
    const { uid } = await getVisitor();
    const counter = store.doc(db, "limits", uid);
    const previous = await store.getDoc(counter).then((found: any) => found.data() ?? {}, () => ({}));

    const { gap, day } = LIMITS[kind];
    const last: Date | undefined = previous[`${kind}At`]?.toDate();
    const elapsed = last ? (Date.now() - last.getTime()) / 1000 : Infinity;
    if (elapsed < gap) throw new Error(t("Espera {seconds} s antes de enviar otro.", { seconds: Math.ceil(gap - elapsed) }));
    // Las reglas cuentan los días en UTC
    const toDay = (date: Date) => date.toISOString().slice(0, 10);
    const count = last && toDay(last) === toDay(new Date()) ? (previous[`${kind}N`] ?? 0) + 1 : 1;
    if (count > day) throw new Error(t("Has llegado al máximo de envíos por hoy. ¡Gracias! Vuelve mañana."));

    const target = store.doc(store.collection(db, collection));
    const batch = store.writeBatch(db);
    batch.set(counter, { [`${kind}At`]: store.serverTimestamp(), [`${kind}N`]: count }, { merge: true });
    batch.set(target, { ...data, uid, createdAt: store.serverTimestamp() });
    try {
        await batch.commit();
    } catch (error) {
        if ((error as { code?: string }).code !== "permission-denied") throw error;
        throw new Error(t("No se pudo enviar. Revisa los datos o espera un poco y vuelve a intentarlo."));
    }
    return target.id;
};

const SENT_KEY = "yi-sent";
/** Los envíos hechos desde este navegador. */
const getSentIds = (): string[] => {
    try {
        const ids: unknown = JSON.parse(localStorage.getItem(SENT_KEY) ?? "[]");
        return Array.isArray(ids) ? ids.filter((id) => typeof id === "string") : [];
    } catch {
        return [];
    }
};

export const submitIcon = async (
    { sketch, author, ...data }: { name: string; category: string; tags: string[]; author: string; sketch: Sketch },
) => {
    const id = await send("icon", "submissions", {
        ...data,
        ...cleanSketch(sketch),
        author: author.trim().slice(0, 60) || "Anónimo",
        status: "pending",
    });
    try {
        localStorage.setItem(SENT_KEY, JSON.stringify([id, ...getSentIds()].slice(0, 50)));
    } catch { /* sin almacenamiento, no se recuerdan */ }
};

export const sendMessage = ({ type, text, contact }: Pick<Message, "type" | "text" | "contact">) =>
    send("msg", "messages", {
        type,
        text: text.trim().slice(0, 2000),
        contact: contact.trim().slice(0, 120),
        page: location.pathname.slice(0, 100),
        status: "new",
    });

// Lectura

const list = async (collection: Collection, status: string, max: number) => {
    const { store, db } = await load();
    const found = await store.getDocs(store.query(
        store.collection(db, collection),
        store.where("status", "==", status),
        store.orderBy("createdAt", "desc"),
        store.limit(max),
    ));
    // Sin conexión, Firestore no falla: devuelve una lista vacía, y parecería que no hay ninguno
    if (found.metadata?.fromCache) throw new Error("Sin conexión con la base de datos");
    return found.docs.map((document: any) => ({ id: document.id, ...document.data() }));
};

export const listIcons = (status: Status): Promise<Submission[]> => list("submissions", status, 500);
export const listMessages = (status: Message["status"]): Promise<Message[]> => list("messages", status, 200);

export const listMine = async (): Promise<Submission[]> => {
    const ids = getSentIds();
    if (!ids.length) return [];
    const { store, db } = await load();
    const documents = await Promise.all(ids.map((id) => store.getDoc(store.doc(db, "submissions", id)).catch(() => null)));
    return documents.filter((document) => document?.exists()).map((document) => ({ id: document.id, ...document.data() }));
};

// Revisión (las reglas solo se lo permiten al admin)

export const reviewIcon = async (
    id: string,
    changes: Partial<Pick<Submission, "status" | "name" | "category" | "tags" | "note" | "data">>,
) => {
    const { store, db, session } = await load();
    await store.updateDoc(store.doc(db, "submissions", id), {
        ...changes,
        reviewedAt: store.serverTimestamp(),
        reviewer: session.currentUser?.email ?? "",
    });
};

export const setMessageStatus = async (id: string, status: Message["status"]) => {
    const { store, db } = await load();
    await store.updateDoc(store.doc(db, "messages", id), { status });
};

export const remove = async (id: string, collection: Collection) => {
    const { store, db } = await load();
    await store.deleteDoc(store.doc(db, collection, id));
};
