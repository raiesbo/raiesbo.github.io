import createIcon from "./icons.js";

export default function projectsView(arr, parentElement) {
    for (let j = 0; j < arr.length; j++) {
        const project = arr[j];

        const li = document.createElement("li");
        li.classList.add("project");

        const header = document.createElement("header");
        header.classList.add("projects-header");

        const h3 = document.createElement("h3");
        h3.classList.add("project-name");
        h3.textContent = project.title;

        const spanLinks = document.createElement("span");
        spanLinks.classList.add("project-links");

        if (project.links.repo) {
            spanLinks.append(externalLink(project.links.repo, `${project.title} source code on GitHub`, "github-square"));
        }
        if (project.links.website) {
            spanLinks.append(externalLink(project.links.website, `${project.title} live site`, "external-link"));
        }
        header.append(h3, spanLinks);

        // Tech list
        const pTech = document.createElement("p");
        pTech.classList.add("project-tech");
        pTech.textContent = project.technologies;

        // Description
        const pDescription = document.createElement("p");
        pDescription.classList.add("projects");
        pDescription.classList.add("description");
        pDescription.textContent = project.description;

        li.append(header, pTech, pDescription);
        parentElement.appendChild(li);
    }

    // CTA
    const btnLi = document.createElement("li");
    const btn = document.createElement("a");
    btn.classList.add("btn");
    btn.setAttribute("href", "https://raiesbo.dev/");
    btn.setAttribute("target", "_blank");
    btn.setAttribute("rel", "noreferrer");
    btn.textContent = "VISIT THE PORTFOLIO";
    btnLi.append(btn);
    parentElement.append(btnLi);
}

const externalLink = (url, label, icon) => {
    const a = document.createElement("a");
    a.setAttribute("href", url);
    a.setAttribute("target", "_blank");
    a.setAttribute("rel", "noreferrer");
    a.setAttribute("aria-label", `${label} (opens in a new tab)`);
    a.setAttribute("title", label);
    a.appendChild(createIcon(icon, "lg"));
    return a;
};
