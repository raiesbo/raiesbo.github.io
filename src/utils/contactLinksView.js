import createIcon from "./icons.js";

export default function contactLinksView (arr, parentElement) {
    for (let j = 0; j < arr.length; j++) {
        const { name, url, icon } = arr[j];

        const li = document.createElement("li");
        const a = document.createElement("a");

        a.setAttribute("href", url);
        a.setAttribute("title", name);
        // mailto links open the mail client, not a new tab
        if (url.startsWith("mailto:")) {
            a.setAttribute("aria-label", name);
        } else {
            a.setAttribute("target", "_blank");
            a.setAttribute("rel", "noreferrer");
            a.setAttribute("aria-label", `${name} (opens in a new tab)`);
        }

        a.appendChild(createIcon(icon));
        li.appendChild(a);
        parentElement.appendChild(li);
    }
}
