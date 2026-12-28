import type { IconName } from "youricons";
import { t } from "./i18n.ts";

export type Category = { id: string; label: string; icon: IconName };

const LABELS: Record<string, [label: string, icon: IconName]> = {
    interface: [t("Interfaz"), "settings"],
    arrows: [t("Flechas"), "arrow-right"],
    media: [t("Multimedia"), "play"],
    communication: [t("Comunicación"), "message"],
    files: [t("Archivos"), "folder"],
    devices: [t("Dispositivos"), "smartphone"],
    commerce: [t("Comercio"), "shopping-cart"],
    weather: [t("Clima"), "cloud-sun"],
    development: [t("Desarrollo"), "code"],
    objects: [t("Objetos"), "lightbulb"],
    health: [t("Salud"), "heart-pulse"],
    nature: [t("Naturaleza"), "leaf"],
    text: [t("Texto"), "type"],
    charts: [t("Gráficos"), "bar-chart"],
    travel: [t("Viajes"), "map"],
    time: [t("Tiempo"), "clock"],
    food: [t("Comida"), "utensils"],
    education: [t("Educación"), "graduation-cap"],
    security: [t("Seguridad"), "shield"],
    sports: [t("Deportes"), "dumbbell"],
    layout: [t("Diseño"), "layout"],
    people: [t("Personas"), "users"],
    social: [t("Redes sociales"), "instagram"],
    math: [t("Matemáticas"), "sigma"],
    shapes: [t("Formas"), "hexagon"],
    household: [t("Hogar"), "sofa"],
    finance: [t("Finanzas"), "piggy-bank"],
    logos: ["Logos", "github"],
    editing: [t("Edición"), "pen-tool"],
    emoji: ["Emoji", "face-happy"],
    accessibility: [t("Accesibilidad"), "accessibility-circle"],
    music: [t("Música"), "music-note"],
    connectivity: [t("Conectividad"), "wifi"],
    business: [t("Negocios"), "briefcase"],
    transport: [t("Transporte"), "bus"],
    buildings: [t("Edificios"), "skyscraper"],
    animals: [t("Animales"), "cat"],
    science: [t("Ciencia"), "test-tube"],
    space: [t("Espacio"), "planet"],
    tools: [t("Herramientas"), "screwdriver"],
    clothing: [t("Ropa"), "tshirt"],
    games: [t("Juegos"), "dices"],
    celebration: [t("Celebraciones"), "party-popper"],
    community: [t("Comunidad"), "users"],
};

export const CATEGORIES: Category[] = Object.entries(LABELS)
    .map(([id, [label, icon]]) => ({ id, label, icon }))
    .sort((a, b) => a.label.localeCompare(b.label));

export const getCategoryLabel = (id: string) => LABELS[id]?.[0] ?? id;

/** De una marca solo se pueden subir logos que permitan usarse. */
export const isBrandCategory = (id: string) => id === "logos" || id === "social";
