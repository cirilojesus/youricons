import { createHash } from "node:crypto";
import { once } from "node:events";
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, utimesSync, writeFileSync } from "node:fs";
import { availableParallelism } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { parentPort, Worker } from "node:worker_threads";
import type { Corners, Weight } from "../../core/options.ts";
import { buildFont, type FontIcon } from "./font.ts";
import { GLYPHS, type GlyphVariant } from "./glyphs.ts";
import { TEXT_VARIANTS } from "./ligatures.ts";
import { NATIVE_GLYPHS } from "./native.ts";

/** Una fuente por generar: woff2 para la web y ttf para React Native. */
export type FontRequest = {
    variant: GlyphVariant;
    weight: Weight;
    corners: Corners;
    format: "woff2" | "ttf";
    icons: FontIcon[];
};
type FontResponse = { font: Uint8Array } | { error: string };

/** Lo que hace cada proceso en paralelo: genera las fuentes que le van llegando. */
export const listenForFonts = () => {
    parentPort!.on("message", ({ variant, weight, corners, format, icons }: FontRequest) => {
        let response: FontResponse;
        try {
            const draw = (format === "woff2" ? GLYPHS : NATIVE_GLYPHS)[variant];
            const family = `youricons-${variant}-${weight}-${corners}`;
            response = { font: buildFont(family, icons, draw, { weight, corners }, format, format === "woff2" && (TEXT_VARIANTS as readonly string[]).includes(variant)) };
        } catch (error) {
            response = { error: (error as Error).message };
        }
        parentPort!.postMessage(response);
    });
};

const WEEK = 7 * 24 * 3600 * 1000;

/** Genera las fuentes en paralelo. Las que no han cambiado salen de la caché. */
export const buildFonts = async (
    requests: FontRequest[],
    cache: string,
    onProgress: (left: number) => void,
): Promise<Buffer[]> => {
    mkdirSync(cache, { recursive: true });
    // Este archivo, ya compilado, lleva dentro el motor y los generadores
    const program = readFileSync(fileURLToPath(import.meta.url));
    const files = requests.map((request) =>
        join(cache, createHash("sha1").update(program).update(JSON.stringify(request)).digest("hex")));
    const results = files.map((file) => (existsSync(file) ? readFileSync(file) : undefined));
    const pending = results.flatMap((result, i) => (result ? [] : [i]));

    let done = 0;
    const work = async () => {
        const worker = new Worker(new URL(import.meta.url));
        try {
            for (let i = pending.shift(); i !== undefined; i = pending.shift()) {
                worker.postMessage(requests[i]);
                // Si el proceso falla, once() lanza el error
                const [response] = await once(worker, "message") as [FontResponse];
                if ("error" in response) throw new Error(response.error);
                results[i] = Buffer.from(response.font);
                writeFileSync(files[i], results[i]!);
                if (++done % 25 === 0) onProgress(pending.length);
            }
        } finally {
            await worker.terminate();
        }
    };
    // Deja dos núcleos libres para no bloquear el ordenador
    const count = Math.min(pending.length, Math.max(1, availableParallelism() - 2));
    await Promise.all(Array.from({ length: count }, work));

    // Borra de la caché lo que lleva una semana sin usarse
    const now = new Date();
    for (const file of files) utimesSync(file, now, now);
    for (const name of readdirSync(cache)) {
        const file = join(cache, name);
        if (now.getTime() - statSync(file).mtimeMs > WEEK) rmSync(file);
    }
    return results as Buffer[];
};
