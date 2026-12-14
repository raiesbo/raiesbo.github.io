export default function languagesView (arr, parentElement) {
    for (let i = 0; i < arr.length; i++) {
        const lang = arr[i];
        const li = document.createElement("li");

        const h3 = document.createElement("h3");
        h3.classList.add("language");
        h3.textContent = lang.language;

        const span = document.createElement("span");
        span.classList.add("language-level");
        span.textContent = lang.level;

        li.append(h3, span);
        parentElement.appendChild(li);
    }
}