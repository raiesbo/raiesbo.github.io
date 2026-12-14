const messages = {
    header: {
        name: "Raimon Espasa Bou",
        title: "Berlin-based Full-Stack Engineer",
        links: [
            {
                name: "Email",
                url: "mailto:raiesbo@gmail.com",
                icon: "far fa-envelope"
            },
            {
                name: "LinkedIn",
                url: "https://www.linkedin.com/in/raiesbo/",
                icon: "fab fa-linkedin-in"
            },
            {
                name: "GitHub",
                url: "https://github.com/raiesbo",
                icon: "fab fa-github-alt"
            },
            {
                name: "Portfolio",
                url: "https://raiesbo.dev/",
                icon: "fas fa-home"
            }
        ]
    },
    sections: {
        profile: [
            "I am a Berlin-based **Full-Stack Engineer** building products end to end, from the interface to the **cloud** it runs on: **React and Next.js** front ends, **TypeScript and Go** services, and the **Google Cloud** infrastructure underneath.",
            "Lately much of my work sits on the platform side: **reducing cloud costs** and reshaping infrastructure so it is simpler to run and cheaper to scale, with Docker, Terraform, CI/CD pipelines and production monitoring.",
            "Before software I worked as an **architect** for five years, and it still shapes how I work: design the structure before the details, make trade-offs visible, and treat a project as something the whole team owns. I am currently studying for a **bachelor's in computer science** alongside work."
        ],
        skills: [
            {
                label: "Languages",
                content: "TypeScript, JavaScript, Go, Python, SQL, HTML & CSS"
            },
            {
                label: "Frameworks & Libraries",
                content: "React, Next.js, Node.js, Express, Jest, Cypress, Playwright, D3.js"
            },
            {
                label: "Cloud & Data",
                content: "Google Cloud (Cloud Run, Cloud Functions), serverless, PostgreSQL, MongoDB, Firestore, cost optimization"
            },
            {
                label: "Delivery & Tools",
                content: "Docker, Terraform, CI/CD (GitHub Actions), monitoring & observability, Git (GitHub & GitLab), Auth0, Jira/Confluence"
            },
            {
                label: "Design",
                content: "Figma"
            }
        ],
        projects: [
            {
                title: "Lift Log",
                technologies: "React, TypeScript, PWA, IndexedDB, Go, Firestore, Cloud Run",
                description: "Offline-first progressive web app to log sets, plan routines and follow progress through personal records, an estimated one-rep max and a training calendar. Data lives on the device in IndexedDB; an optional, invite-only Go service on Cloud Run keeps a lifter's devices in sync.",
                links: {
                    repo: "https://github.com/raiesbo/lift-log",
                    website: "https://lift.raiesbo.dev/"
                },
                icons: {
                    repo: "fab fa-github-square fa-lg",
                    website: "fas fa-external-link-square-alt fa-lg"
                }
            },
            {
                title: "JAMS",
                technologies: "React, TypeScript, Go, Python, PostgreSQL, LLM, Docker",
                description: "Job application management system: paste a job offer from anywhere, an LLM-backed Python service extracts its details and a Go API stores it in PostgreSQL, de-duplicated against what is already tracked. Includes stage history, reminders and an iCal feed for interviews and deadlines.",
                links: {
                    repo: null,
                    website: null
                },
                icons: {
                    repo: "fab fa-github-square fa-lg",
                    website: "fas fa-external-link-square-alt fa-lg"
                }
            },
            {
                title: "Food Tracker",
                technologies: "Next.js, TypeScript, Sass, Prisma, Auth0, PostgreSQL",
                description: "Master's thesis project. Platform that increases the visibility of a city's food trucks and showcases their quality and diversity, with user interactions and order management for the service providers.",
                links: {
                    repo: "https://github.com/raiesbo/food-tracker",
                    website: "https://food-tracker-tfm.vercel.app/"
                },
                icons: {
                    repo: "fab fa-github-square fa-lg",
                    website: "fas fa-external-link-square-alt fa-lg"
                }
            }
        ],
        education: [
            {
                title: "Bachelor's Degree in Computer Science",
                university: "Open University of Catalonia",
                date: "In progress",
                extraInfo: null
            },
            {
                title: "Master's Degree in Web Apps and Websites Development",
                university: "Open University of Catalonia",
                date: "2021 - 2023",
                extraInfo: null
            },
            {
                title: "Architecture",
                university: "Warsaw University of Technology",
                date: "2014 - 2015",
                extraInfo: "Erasmus Exchange Program"
            },
            {
                title: "Architecture",
                university: "Polytechnic University of Valencia",
                date: "2010 - 2016",
                extraInfo: null
            }
        ],
        experience: [
            {
                position: "Software Engineer",
                company: "ServiceHero",
                place: "Berlin, Germany",
                date: "08.2022 - present",
                tasks: [
                    "Full-stack product development: React/Next.js interfaces and TypeScript and Go services, including integrations with HubSpot.",
                    "Reduced cloud costs and reshaped the Google Cloud infrastructure (Cloud Run, Cloud Functions, managed SQL and NoSQL) to be simpler to run and cheaper to scale.",
                    "Infrastructure as code with Terraform; containerized delivery with Docker and CI/CD pipelines on GitHub Actions.",
                    "Production monitoring and alerting."
                ]
            },
            {
                position: "Full Stack Developer",
                company: "Webgears Group",
                place: "Berlin, Germany",
                date: "08.2021 - 07.2022",
                tasks: [
                    "Next.js application development for multiple voucher white-labels and portals.",
                    "Unit, E2E and regression testing with Cypress and Jest.",
                    "Web performance optimization, measured with Lighthouse."
                ]
            },
            {
                position: "Architect",
                company: "rundzwei Architekten",
                place: "Berlin, Germany",
                date: "04.2017 - 07.2021",
                tasks: [
                    "Teamwork in an international, multidisciplinary environment with a flat hierarchy and collective ownership of projects.",
                    "Architecture competition workflow similar to agile methodology.",
                    "Website management: updating projects and writing and publishing articles."
                ]
            },
            {
                position: "Architect Intern",
                company: "Funkciona Architekti",
                place: "Warsaw, Poland",
                date: "10.2016 - 03.2017",
                tasks: [
                    "Frequent business trips to construction sites in different countries of the European Union.",
                    "Ongoing contact with contractors and coordination between disciplines."
                ]
            },
            {
                position: "Architect Intern",
                company: "Antonio Altarriba Architects",
                place: "Valencia, Spain",
                date: "09.2015 - 07.2016",
                tasks: [
                    "3D modelling and rendering with Rhino 3D and V-Ray, and video renderings with Lumion."
                ]
            }
        ],
        certs: [
            {
                title: "Cloud Digital Leader",
                school: "Google Cloud",
                date: "08.2026"
            },
            {
                title: "AWS Fundamentals: Cloud, Serverless and Operations",
                school: "Commit Academy",
                date: "09.2026"
            },
            {
                title: "Claude Code in Action",
                school: "Anthropic Academy",
                date: "08.2026"
            }
        ],
        languages: [
            {
                language: "Spanish",
                level: "Native"
            },
            {
                language: "Catalan",
                level: "Native"
            },
            {
                language: "German",
                level: "Intermediate"
            },
            {
                language: "English",
                level: "Working Proficiency"
            }
        ]
    }
};

export default messages;
