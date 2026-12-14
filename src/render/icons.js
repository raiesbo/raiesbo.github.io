import { faEnvelope, faFilePdf } from "@fortawesome/free-regular-svg-icons";
import { faGithubAlt, faLinkedinIn, faSquareGithub } from "@fortawesome/free-brands-svg-icons";
import { faHouse, faSquareUpRight } from "@fortawesome/free-solid-svg-icons";

// Only the icons the CV uses. They are written into the HTML at build time, so no icon code ships to the browser.
const icons = {
    "envelope": faEnvelope,
    "file-pdf": faFilePdf,
    "linkedin": faLinkedinIn,
    "github": faGithubAlt,
    "github-square": faSquareGithub,
    "home": faHouse,
    "external-link": faSquareUpRight
};

// Decorative <svg> markup for an icon name; the surrounding link carries the accessible name.
export default function iconSvg(name, size = "") {
    const definition = icons[name];
    if (!definition) throw new Error(`Unknown icon: ${name}`);

    const [width, height, , , pathData] = definition.icon;
    const paths = (Array.isArray(pathData) ? pathData : [pathData])
        .map(d => `<path fill="currentColor" d="${d}"/>`)
        .join("");
    const classes = size ? `icon icon--${size}` : "icon";
    // Intrinsic size (1em tall) so the icon stays small even before or without the stylesheet.
    const sizeAttrs = `width="${(width / height).toFixed(3)}em" height="1em"`;

    return `<svg class="${classes}" ${sizeAttrs} viewBox="0 0 ${width} ${height}" aria-hidden="true" focusable="false">${paths}</svg>`;
}
