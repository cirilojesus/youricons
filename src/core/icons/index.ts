import { accessibility } from "./accessibility.ts";
import { animals } from "./animals.ts";
import { arrows } from "./arrows.ts";
import { base } from "./base.ts";
import { buildings } from "./buildings.ts";
import { business } from "./business.ts";
import { celebration } from "./celebration.ts";
import { charts } from "./charts.ts";
import { clothing } from "./clothing.ts";
import { commerce } from "./commerce.ts";
import { communication } from "./communication.ts";
import { community } from "./community.ts";
import { connectivity } from "./connectivity.ts";
import { development } from "./development.ts";
import { devices } from "./devices.ts";
import { editing } from "./editing.ts";
import { education } from "./education.ts";
import { emoji } from "./emoji.ts";
import { files } from "./files.ts";
import { finance } from "./finance.ts";
import { food } from "./food.ts";
import { games } from "./games.ts";
import { health } from "./health.ts";
import { household } from "./household.ts";
import { layout } from "./layout.ts";
import { logos } from "./logos.ts";
import { math } from "./math.ts";
import { media } from "./media.ts";
import { music } from "./music.ts";
import { nature } from "./nature.ts";
import { objects } from "./objects.ts";
import { people } from "./people.ts";
import { science } from "./science.ts";
import { security } from "./security.ts";
import { shapes } from "./shapes.ts";
import { social } from "./social.ts";
import { space } from "./space.ts";
import { sports } from "./sports.ts";
import { text } from "./text.ts";
import { time } from "./time.ts";
import { tools } from "./tools.ts";
import { transport } from "./transport.ts";
import { travel } from "./travel.ts";
import { ui } from "./ui.ts";
import { weather } from "./weather.ts";

export const icons = {
    ...base,
    ...accessibility,
    ...animals,
    ...arrows,
    ...buildings,
    ...business,
    ...celebration,
    ...charts,
    ...clothing,
    ...commerce,
    ...communication,
    ...community,
    ...connectivity,
    ...development,
    ...devices,
    ...editing,
    ...education,
    ...emoji,
    ...files,
    ...finance,
    ...food,
    ...games,
    ...health,
    ...household,
    ...layout,
    ...logos,
    ...math,
    ...media,
    ...music,
    ...nature,
    ...objects,
    ...people,
    ...science,
    ...security,
    ...shapes,
    ...social,
    ...space,
    ...sports,
    ...text,
    ...time,
    ...tools,
    ...transport,
    ...travel,
    ...ui,
    ...weather,
};

export type IconName = keyof typeof icons;

/** Logos: ni el grosor ni las esquinas cambian su forma. */
export const fixedIcons: ReadonlySet<string> = new Set([
    ...Object.keys(logos),
    "android",
    "apple-logo",
    "chrome",
    "discord",
    "dribbble",
    "facebook",
    "figma",
    "git",
    "github",
    "google",
    "instagram",
    "linkedin",
    "pinterest",
    "reddit",
    "spotify",
    "telegram",
    "tiktok",
    "twitch",
    "whatsapp",
    "windows",
    "x-twitter",
    "youtube",
]);
