export default function educationView (arr, parentElement) {
    for (let i = 0; i < arr.length; i++) {
        const edu = arr[i];

        const li = document.createElement("li");
        li.classList.add("edu");

        const header = document.createElement("header");
        const h3 = document.createElement("h3");
        h3.classList.add("edu-name");
        h3.textContent = edu.title;

        header.appendChild(h3)

        if (edu.extraInfo) {
            const spanExtra = document.createElement("span");
            spanExtra.classList.add("extra");
            spanExtra.textContent = edu.extraInfo;
            header.appendChild(spanExtra);
        }

        const p = document.createElement("p");
        p.classList.add("edu__info");
        
        const spanUni = document.createElement("span");
        spanUni.classList.add("university");
        spanUni.textContent = edu.university;

        const spanDate = document.createElement("span");
        spanDate.classList.add("date");
        spanDate.textContent = edu.date;

        p.append(spanUni, spanDate);

        li.append(header, p);
        parentElement.appendChild(li);
    }
}