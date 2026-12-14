import { faEnvelope } from "@fortawesome/free-regular-svg-icons";
import { faGithubAlt, faLinkedinIn, faSquareGithub } from "@fortawesome/free-brands-svg-icons";
import { faHouse, faSquareUpRight } from "@fortawesome/free-solid-svg-icons";

// Only the icons the CV uses are imported, so the bundle carries just their SVG paths.
const icons = {
    "envelope": faEnvelope,
    "linkedin": faLinkedinIn,
    "github": faGithubAlt,
    "github-square": faSquareGithub,
    "home": faHouse,
    "external-link": faSquareUpRight
};

const SVG_NS = "http://www.w3.org/2000/svg";

// Builds a decorative <svg> for an icon name; the surrounding link carries the accessible name.
export default function createIcon(name, size = "") {
    const definition = icons[name];
    if (!definition) throw new Error(`Unknown icon: ${name}`);

    const [width, height, , , pathData] = definition.icon;
    const paths = Array.isArray(pathData) ? pathData : [pathData];

    const svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");
    svg.classList.add("icon");
    if (size) svg.classList.add(`icon--${size}`);

    paths.forEach(d => {
        const path = document.createElementNS(SVG_NS, "path");
        path.setAttribute("d", d);
        path.setAttribute("fill", "currentColor");
        svg.appendChild(path);
    });

    return svg;
}
