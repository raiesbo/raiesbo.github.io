import iconSvg from "./icons.js";

// Renders the CV data (src/config/messages.js) to HTML strings at build time.
// Every function is pure: data in, markup out. Text is always escaped.

const escapeHtml = (value) => String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

// "https://www.linkedin.com/in/raiesbo/" -> "linkedin.com/in/raiesbo", "mailto:a@b.c" -> "a@b.c"
const displayUrl = (url) => url
    .replace(/^mailto:/, "")
    .replace(/^https?:\/\/(www\.)?/, "")
    .replace(/\/$/, "");

const NEW_TAB = "(opens in a new tab)";

const externalLink = (url, label, icon, size = "") =>
    `<a href="${escapeHtml(url)}" target="_blank" rel="noreferrer" title="${escapeHtml(label)}" aria-label="${escapeHtml(`${label} ${NEW_TAB}`)}">${iconSvg(icon, size)}</a>`;

// "**bold**" segments become <strong>
const withBold = (text) => escapeHtml(text)
    .split("**")
    .map((part, i) => (i % 2 ? `<strong class="bold">${part}</strong>` : part))
    .join("");

const isLocalFile = (url) => url.startsWith("./");

export const renderContactLinks = (links) => links.map(({ name, url, icon }) => {
    // A file from this site (the PDF CV): download it, and leave it out of the printed CV itself.
    if (isLocalFile(url)) {
        return `<li class="no-print"><a href="${escapeHtml(url)}" download title="${escapeHtml(name)}" aria-label="${escapeHtml(name)}">${iconSvg(icon)}</a></li>`;
    }
    const isMail = url.startsWith("mailto:");
    const link = isMail
        ? `<a href="${escapeHtml(url)}" title="${escapeHtml(name)}" aria-label="${escapeHtml(name)}">${iconSvg(icon)}</a>`
        : externalLink(url, name, icon);
    // The written-out address only shows when printing, where icons alone are useless.
    return `<li>${link}<span class="print-only">${escapeHtml(displayUrl(url))}</span></li>`;
}).join("");

export const renderProfile = (paragraphs) =>
    paragraphs.map(p => `<p>${withBold(p)}</p>`).join("");

export const renderSkills = (skills) => skills.map(({ label, content }) =>
    `<li><p class="skill-category">${escapeHtml(label)}</p><p class="skill-list">${escapeHtml(content)}</p></li>`
).join("");

export const renderExperience = (jobs) => jobs.map(job => `
<li class="job">
  <header><h3 class="job__title">${escapeHtml(job.position)}</h3></header>
  <p class="job__info"><span class="job__info--company">${escapeHtml(job.company)}</span><span class="job__info--date">${escapeHtml(job.place)} | ${escapeHtml(job.date)}</span></p>
  <ul class="job__description">${job.tasks.map(t => `<li class="job__description__item">${escapeHtml(t)}</li>`).join("")}</ul>
</li>`).join("");

export const renderProjects = (projects, portfolioUrl) => projects.map(project => {
    const { repo, website } = project.links;
    const links = [
        repo && externalLink(repo, `${project.title} source code on GitHub`, "github-square", "lg"),
        website && externalLink(website, `${project.title} live site`, "external-link", "lg")
    ].filter(Boolean).join("");
    const printUrls = [website, repo].filter(Boolean).map(displayUrl).join(" · ");

    return `
<li class="project">
  <header class="projects-header"><h3 class="project-name">${escapeHtml(project.title)}</h3><span class="project-links">${links}</span></header>
  <p class="project-tech">${escapeHtml(project.technologies)}</p>
  <p class="projects description">${escapeHtml(project.description)}</p>
  ${printUrls ? `<p class="print-only project-urls">${escapeHtml(printUrls)}</p>` : ""}
</li>`;
}).join("") + `
<li class="cta"><a class="btn" href="${escapeHtml(portfolioUrl)}" target="_blank" rel="noreferrer">VISIT THE PORTFOLIO<span class="visually-hidden"> ${NEW_TAB}</span></a></li>`;

export const renderEducation = (education) => education.map(edu => `
<li class="edu">
  <header><h3 class="edu-name">${escapeHtml(edu.title)}</h3>${edu.extraInfo ? `<span class="extra">${escapeHtml(edu.extraInfo)}</span>` : ""}</header>
  <p class="edu__info"><span class="university">${escapeHtml(edu.university)}</span><span class="date">${escapeHtml(edu.date)}</span></p>
</li>`).join("");

export const renderCerts = (certs) => certs.map(cert => `
<li class="cert">
  <header><h3 class="cert-name">${escapeHtml(cert.title)}</h3></header>
  <p><span class="cert-academy">${escapeHtml(cert.school)}</span><span class="cert-date">${escapeHtml(cert.date)}</span></p>
</li>`).join("");

export const renderLanguages = (languages) => languages.map(lang =>
    `<li><h3 class="language">${escapeHtml(lang.language)}</h3><span class="language-level">${escapeHtml(lang.level)}</span></li>`
).join("");

// All placeholders in index.html, keyed by name: <!--cv:name-->
export default function renderCv(messages) {
    const { header, sections } = messages;
    const portfolio = header.links.find(l => l.name === "Portfolio");

    return {
        "name": escapeHtml(header.name),
        "title": escapeHtml(header.title),
        "contact-links": renderContactLinks(header.links),
        "profile": renderProfile(sections.profile),
        "skills": renderSkills(sections.skills),
        "experience": renderExperience(sections.experience),
        "projects": renderProjects(sections.projects, portfolio ? portfolio.url : "https://raiesbo.dev/"),
        "education": renderEducation(sections.education),
        "certs": renderCerts(sections.certs),
        "languages": renderLanguages(sections.languages)
    };
}
