const logotext = "YUNIF";
const meta = {
    title: "YUNIF PUTRA PRADEKA",
    description: "I’m Yunif Fullstack Developer From Purbalingga",
};

const introdata = {
    badges: [
        "Ex • Software Engineer (Tenaga Ahli) – Ditjen Dukcapil Kemendagri RI",
        "Fullstack Web Developer • PT Bentang Inspira Teknologi",
    ],
    title: "I’m Yunif Putra Pradeka",
    animated: {
        first: "Software Engineer & IT Consultant",
        second: "Fullstack Web Developer",
        third: "Microservices & Event-Driven Architect",
        fourth: "Generative AI (LLM & RAG) Engineer",
    },
    description: "Results-driven Software Engineer and IT Consultant specializing in mission-critical enterprise systems and national-scale government platforms. Experienced in high-throughput event-driven microservices (Apache Kafka, Node.js, Golang), Oracle/SQL & Redis/Dragonfly optimization, Docker containerization, and Generative AI (LLMs/RAG) workflows.",
    highlights: [
        { value: "Fullstack & Backend", label: "TypeScript, Node.js, Golang, React & Next.js" },
        { value: "Enterprise Systems", label: "Microservices, Kafka, Oracle, Redis & Docker" },
        { value: "AI & GovTech", label: "Generative AI (LLM/RAG), E-Gov & Biometrics" },
    ],
    hero_slides: [
        [
            {
                src: "assets/images/hero/hero-3.jpeg",
                caption: "Presentasi di Depan Direktur IDKN Kemendagri Dukcapil",
                span: 8,
            },
            {
                src: "assets/images/hero/hero-1.jpeg",
                caption: "Hari Pertama sebagai Tenaga Ahli di Kemendagri (Ditjen Dukcapil)",
                span: 4,
            },
            {
                src: "assets/images/hero/hero-2.jpeg",
                caption: "Migrasi Data Kependudukan IDKN – Ditjen Dukcapil",
                span: 4,
            },
            {
                src: "assets/images/hero/hero-4.jpeg",
                caption: "Rapat Bersama Kasubdit – Integrasi DWH PNBP",
                span: 8,
            },
        ],
        [
            {
                src: "assets/images/hero/hero-6.jpeg",
                caption: "Presentasi Progress Proyek SIMPELKU PNBP",
                span: 6,
            },
            {
                src: "assets/images/hero/hero-7.jpeg",
                caption: "Rapat Bersama Kemenkeu – Beasiswa Nasional PALMAS",
                span: 6,
            },
            {
                src: "assets/images/hero/hero-8.jpeg",
                caption: "Rapat Bersama Direktorat Jenderal Perkebunan",
                span: 6,
            },
            {
                src: "assets/images/hero/hero-9.jpeg",
                caption: "Koordinator Wilayah Kab. Bekasi – Pilkades Digital VoteNow",
                span: 6,
            },
        ],
        [
            {
                src: "assets/images/hero/hero-10.jpeg",
                caption: "Demo Sistem & Diskusi Teknis Bersama Tim",
                span: 8,
            },
            {
                src: "assets/images/hero/hero-5.jpeg",
                caption: "Production Release di Data Center Kemendagri",
                span: 4,
            },
            {
                src: "assets/images/hero/hero-11.jpeg",
                caption: "Daily Engineering Workspace",
                span: 4,
            },
            {
                src: "assets/images/hero/hero-12.jpeg",
                caption: "On-Site Field Duty",
                span: 4,
            },
            {
                src: "assets/images/hero/hero-13.jpeg",
                caption: "Behind the Scenes",
                span: 4,
            },
        ],
    ],
};


const dataabout = {
    title: "About my self",
    aboutme: "I am a student of Muhammadiyah University of Purwokerto with a Bachelor's degree in Informatics Engineering. I have some experiences and one of them is as a freelancer in the field of website development, especially in the front-end developer section. I am also experienced as a Content Creator and Video Editor on the YouTube channel Menatap Channel. Currently I am also active in the Informatics Engineering Student Association of Muhammadiyah University of Purwokerto",
};
const worktimeline = [
    {
        jobtitle: "Software Engineer / Tenaga Ahli Programmer at Ditjen Dukcapil Kemendagri RI (Full-Time)",
        role: "Software Engineer / Tenaga Ahli Programmer",
        company: "Ditjen Dukcapil Kementerian Dalam Negeri RI (Tenaga Ahli)",
        type: "Full-Time",
        where: "Jakarta, Indonesia",
        date: "July 2026 – Present",
        highlights: [
            "Core Software Engineer architecting and developing SIMPELKU, a national-scale platform for managing Non-Tax State Revenue (PNBP) facilitating IDR 6 Trillion in state revenue.",
            "Led system integration between Dukcapil and the Ministry of Finance (Kemenkeu) for real-time state cash reconciliation.",
            "Engineered event-driven microservices with Apache Kafka, ACID-compliant Oracle Database, centralized Data Warehouse (DWH), Dmon 24/7 monitoring, and Docker.",
        ],
    },
    {
        jobtitle: "Fullstack Web Developer at PT Bentang Inspira Teknologi (Full-Time)",
        role: "Fullstack Web Developer",
        company: "PT Bentang Inspira Teknologi",
        type: "Full-Time",
        where: "Bandung, Indonesia",
        date: "February 2026 – Present",
        highlights: [
            "Architected and developed high-availability e-government platforms and SaaS applications using scalable microservices and Docker.",
            "Led development of KPU RI Centralized Master Data System (SIMASTER) and KlikPilih (Digital Voting SaaS) using Node.js, Golang, and React.",
            "Integrated Generative AI/LLMs, Homomorphic Encryption, and biometric hardware (ZKTeco & Face Recognition).",
        ],
    },
    {
        jobtitle: "Fullstack Web Developer at PT Exaque Mandiri Makmur (Part-Time/Remote)",
        role: "Fullstack Web Developer",
        company: "PT Exaque Mandiri Makmur",
        type: "Part-Time / Remote",
        where: "Jakarta (Remote)",
        date: "October 2025 – June 2026",
        highlights: [
            "Re-engineered the client-side using React.js and Tailwind CSS for a modern, responsive, and interactive interface.",
            "Managed MySQL databases and optimized Express.js RESTful APIs, significantly reducing website load time and resolving legacy bugs.",
        ],
    },
    {
        jobtitle: "WordPress Developer at PT Antre Pintar Indonesia (Part-Time/Remote)",
        role: "WordPress Developer",
        company: "PT Antre Pintar Indonesia",
        type: "Part-Time / Remote",
        where: "Jakarta (Remote)",
        date: "September 2025 – June 2026",
        highlights: [
            "Developed custom WordPress themes and plugins using PHP (OOP), MySQL, HTML5, CSS3 (SASS/LESS), and JavaScript.",
            "Performed speed optimization, security hardening, and technical SEO for the QR-based cloud queueing platform.",
        ],
    },
    {
        jobtitle: "Fullstack Developer at PT Bejana Investidata Globalindo (Internship)",
        role: "Fullstack Developer",
        company: "PT Bejana Investidata Globalindo",
        type: "Internship",
        where: "Bandung, Indonesia",
        date: "September 2024 – June 2025",
        highlights: [
            "Built web applications using React.js, Next.js, Vue.js, TypeScript, Express.js, PostgreSQL, Prisma, and Tailwind CSS.",
            "Developed mobile applications using Flutter integrated with Firebase, and utilized Docker and Git for development workflows.",
        ],
    },
    {
        jobtitle: "Programmer & Front-End Developer at English Education Department UMP (Lecturer Research)",
        role: "Programmer & Front-End Developer",
        company: "English Education Department, Universitas Muhammadiyah Purwokerto",
        type: "Lecturer Research",
        where: "Purwokerto, Indonesia",
        date: "June 2024 – August 2024",
        highlights: [
            "Designed and built interactive English educational games for elementary school students (registered HaKI copyrights).",
        ],
    },
];

const skills = [
{
    name: "Javascript",
    value: 80,
},
{
    name: "ReactJS",
    value: 85,
},
{
    name: "NextJS",
    value: 80,
},
{
    name: "ExpressJs",
    value: 85,
},
{
    name: "Dart",
    value: 70,
},
{
    name: "PostgreSQL",
    value: 85,
},
{
    name: "Git",
    value: 85,
},
{
    name: "Adobe Premiere Pro",
    value: 90,
},

];

const services = [{
    title: "Web Apps",
    description: "Building modern web applications using cutting-edge technologies like ReactJS, NextJS, ExpressJS, and PostgreSQL. Prioritizing performance, security, and responsive design to deliver an optimal user experience. Utilizing PostgreSQL for robust, scalable, and efficient database management. Ideal for e-commerce platforms, admin dashboards, and various business needs.",
},
{
    title: "Mobile Apps",
    description: "Developing cross-platform mobile applications using Flutter, ensuring smooth performance on both Android and iOS. Integrated with backend services through Firebase and RESTful APIs, featuring responsive and user-friendly designs for diverse mobile application requirements.",
},
{
    title: "Moodle & Worldpress Web Apps",
    description: "Providing development and customization services for websites using Moodle and WordPress. From creating Learning Management Systems (LMS) for online education to building professional websites with customized themes and plugins tailored to your needs.",
},
];

const dataportfolio = [
    {
        img: [
            "assets/images/simpelku/simpelku-1.png",
            "assets/images/simpelku/simpelku-2.png",
            "assets/images/simpelku/simpelku-3.png",
            "assets/images/simpelku/simpelku-4.png",
            "assets/images/simpelku/simpelku-5.png",
        ],
        title: "SIMPELKU PNBP Dukcapil",
        role: "Core Developer | Ditjen Dukcapil Kemendagri",
        description: "Enterprise national platform for managing Non-Tax State Revenue (PNBP) transactions (IDR 6 Trillion impact) with real-time Kemenkeu reconciliation, Apache Kafka, Oracle Database, DWH, and Dmon monitoring.",
        tech: "TypeScript, Node.js, Oracle Database, Apache Kafka, Docker, Microservices",
        link: "",
    },
    {
        img: [
            "assets/images/votenow/gambar1.jpeg",
            "assets/images/votenow/gambar2.jpeg",
            "assets/images/votenow/gambar3.jpeg",
            "assets/images/votenow/gambar4.jpeg",
            "assets/images/votenow/gambar5.jpeg",
            "assets/images/votenow/gambar6.jpeg",
        ],
        title: "VoteNow – Digital Pilkades",
        role: "Mobile Application Developer | PT Bentang Inspira Teknologi",
        description: "Secure digital voting Android app for Village Head Elections (Pilkades) across Bekasi, Indramayu, and Karawang featuring Face Recognition, ZKTeco fingerprint biometrics, Homomorphic Encryption, and receipt printer integration.",
        tech: "Kotlin, Python (Face Recognition), ZKTeco Biometrics, Homomorphic Encryption",
        link: "",
    },
    {
        img: [
            "assets/images/palma/gambar1.png",
            "assets/images/palma/gambar2.png",
            "assets/images/palma/gambar3.png",
            "assets/images/palma/gambar4.png",
            "assets/images/palma/gambar5.jpeg",
        ],
        title: "PALMAS – National Scholarship Platform",
        role: "Software Developer | BPDPKS & Kementerian Pertanian",
        description: "High-availability national plantation scholarship management platform serving 33,000+ active users across Indonesia with Dockerized deployment, Redis & Dragonfly caching, and optimized MySQL architecture.",
        tech: "Docker, Redis, Dragonfly, MySQL, RESTful API",
        link: "",
    },
    {
        img: [
            "assets/images/kemenagchat/gambar1.png",
            "assets/images/kemenagchat/gambar2.png",
            "assets/images/kemenagchat/gambar3.png",
            "assets/images/kemenagchat/gambar4.png",
            "assets/images/kemenagchat/gambar5.png",
            "assets/images/kemenagchat/gambar6.png",
        ],
        title: "Kemenag AI WhatsApp Chatbot",
        role: "AI / Software Engineer | Kemenag Kab. Cirebon",
        description: "Generative AI-powered WhatsApp chatbot using Ollama LLM, RAG document processing, and Baileys API to automate public service inquiries, paired with a real-time React 19 & Socket.io admin dashboard.",
        tech: "Ollama LLM, Node.js, Express.js, Prisma ORM, Baileys, Socket.io, React.js",
        link: "",
    },
    {
        img: "",
        title: "ITB Alumni Digital Platform",
        role: "Fullstack Web Developer | Institut Teknologi Bandung",
        description: "Enterprise alumni engagement portal powered by 7+ Dockerized microservices behind an API Gateway, featuring a React 19 dashboard with Recharts analytics, Leaflet geospatial mapping, and Socket.io live updates.",
        tech: "Node.js, API Gateway, Prisma ORM, MySQL, Docker, React.js, Socket.io, Leaflet",
        link: "",
    },
    {
        img: "",
        title: "SIMASTER – KPU RI Master Data",
        role: "Software Engineer | General Election Commission (KPU RI)",
        description: "Centralized Master Data Single Source of Truth (SSOT) for KPU RI featuring a Node.js & Redis rate-limited API Gateway, hybrid SQL/MongoDB architecture, React 19 dashboard with Excel/PDF/CSV export, and automated testing.",
        tech: "Node.js, Redis, Prisma ORM, MongoDB, React.js, Zustand, Jest, Vitest",
        link: "",
    },
    {
        img: "",
        title: "KlikPilih – Digital Voting SaaS",
        role: "Software Engineer | PT Bentang Inspira Teknologi",
        description: "Polyglot microservices SaaS digital voting platform built with Golang (Gin, GORM) and Python (FastAPI, DeepFace, OpenCV) featuring dual-layer biometric liveness verification, Midtrans payments, and WhatsApp notifications.",
        tech: "Golang, Python (FastAPI, DeepFace), React.js, MySQL, Midtrans, WhatsApp API",
        link: "",
    },
    {
        img: "assets/images/exaque.png",
        description: "Website PT Exaque Mandiri Makmur, Sistem Antrean Digital Kelas Enterprise",
        link: "https://exaque.com/",
    },
    {
        img: "assets/images/antre.png",
        description: "Website PT AntrePintar.id, Sistem Antrean Digital Berbasis QR-Code",
        link: "https://antrepintar.id/",
    },
    {
        img: "assets/images/pbi.png",
        description: "Website Profil Prodi Magister Pendidikan Bahasa Inggris Universitas Muhammadiyah Purwokerto",
        link: "https://pbi-pascasarjana.ump.ac.id/",
    },
    {
        img: "assets/images/pbio.png",
        description: "Website Profil Prodi Pendidikan Biologi Universitas Muhammadiyah Purwokerto",
        link: "https://pend-biologi.ump.ac.id/",
    },

    {
        img: "assets/images/point.png",
        description: "Point of sales apotek",
        link: "https://github.com/yunifp/pointofsales_apotek",
    },
    {
        img: "assets/images/digi.png",
        description: "Education games for english elementary student with quizz inside games",
        link: "https://digidogames.com/",
    },
    {
        img: "assets/images/adu.png",
        description: "Education games for elementary student with quizz inside games",
        link: "https://github.com/EdgarZyah/adu_jagoan_inyong.git",
    },

    {
        img: "assets/images/xiao.png",
        description: "Xiaomi Webstore Clone Unofficial",
        link: "https://github.com/yunifp/xiaomi-webstore-clone-reactJS",
    },
    {
        img: "assets/images/hap.png",
        description: "English online class for state high school in purwokerto",
        link: "https://happyreadingstation.com/",
    },
    {
        img: "assets/images/td.jpg",
        description: "ToDo App for Android",
        link: "https://github.com/yunifp/ToDo-App-flutter",
    },
    {
        img: "assets/images/yuk.png",
        description: "Graphic design freelancer website",
        link: "https://yukoo.vercel.app/",
    },
    {
        img: "assets/images/news.png",
        description: "News Website NextJs Using NewsAPI",
        link: "https://news-website-nextjs-newsapi.vercel.app/",
    },
    {
        img: "assets/images/sdc.jpg",
        description: "Self-Driving-Car Autopilot",
        link: "https://github.com/yunifp/self-driving-autopilot",
    }
    ,
    {
        img: "assets/images/dak.png",
        description: "Traditional games called dakon from indonesia with implementation quizz for education",
        link: "https://congklakchamps.digidogames.com/",
    },
    {
        img: "assets/images/bek.png",
        description: "Traditional games called bekel from indonesia with implementation quizz for education",
        link: "https://bekelbounce.digidogames.com/",
    },
    {
        img: "assets/images/ai.jpg",
        description: "Flutter Voice Assistant App with ChatGPT & Dall-E AI Image Generation",
        link: "https://github.com/yunifp/flutter_voice_assistant_app",
    }
    ,
    {
        img: "assets/images/onclass.jpg",
        description: "e-learning website for school",
        link: "https://github.com/yunifp/responsive-e-learning-online-education-website-student-and-teacher-mode-php-mysql",
    },
    {
        img: "assets/images/res.jpg",
        description: "Responsive virgil coconut oil website using Dark-mode",
        link: "https://github.com/yunifp/responsive-website-online-coconut-oil-shop-with-dark-mode",
    }
    ,
    {
        img: "assets/images/j.jpg",
        description: "Beauty 3D login register step by step form with change-theme",
        link: "https://github.com/yunifp/3d-animation-stepbystep-form",
    }
    ,
    {
        img: "assets/images/project2.jpg",
        description: "Responsive watches website using Dark-mode",
        link: "https://github.com/yunifp/responsive-website-watchshop-with-darkmode-",
    }

    ,
    {
        img: "assets/images/webscrap.jpg",
        description: "Webscraper for shopee",
        link: "https://github.com/yunifp/webscraper-for-shopee",
    }
    ,
    {
        img: "assets/images/t.jpg",
        description: "3D Animation Step By Step Login Register Form with change-theme",
        link: "https://github.com/yunifp/3D-animation-StepByStep-form-Login-Register",
    }
    ,
    {
        img: "assets/images/crud.jpg",
        description: "Full-Stack Responsive Admin-Panel",
        link: "https://github.com/yunifp/admin_panel_crud_app_fullstack",
    }
    ,
    {
        img: "assets/images/3dlog.jpg",
        description: "3D login register html css",
        link: "https://github.com/yunifp/3D-login-register-page.github.io",
    }
    ,
    {
        img: "assets/images/quizz.jpg",
        description: "simple game quizz using c#",
        link: "https://github.com/yunifp/quiz-game-with-c-language",
    }
];

const datacertificate = [
    {
        img: "assets/images/msib.png",
        description: "Fullstack Developer Internship at PT.Bejana Investidata Globalindo",
        link: "assets/file/msib.pdf",
    },
    {
        img: "assets/images/profesi.jpg",
        description: "English Proficiency Certificate",
        link: "assets/file/profesi.pdf",
    },
    {
        img: "assets/images/serdak.png",
        description: "Game patent certificate from HaKI",
        link: "assets/file/dak.pdf",
    },
    {
        img: "assets/images/serbek.png",
        description: "Game patent certificate from HaKI",
        link: "assets/file/bek.pdf",
    },
];


const contactConfig = {
    YOUR_EMAIL: "yunifputrapradeka@gmail.com",
    YOUR_FONE: "085895421884",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi vehicula eu nunc et sollicitudin. Cras pulvinar, nisi at imperdiet pharetra. ",
    // creat an emailjs.com account 
    // check out this tutorial https://www.emailjs.com/docs/examples/reactjs/
    YOUR_SERVICE_ID: "service_id",
    YOUR_TEMPLATE_ID: "template_id",
    YOUR_USER_ID: "user_id",
};

const socialprofils = {
    github: "https://github.com/yunifp",
    gitlab: "https://gitlab.com/darrenarmani",
    instagram: "https://www.instagram.com/1_darren.armani/",
    linkedin: "https://www.linkedin.com/in/yunifp/",
};

const codingactivity = {
    subtitle: "Active open-source & enterprise contributor across GitHub and GitLab.",
    featured: {
        platform: "GitHub",
        title: "473+ Contributions in 2026",
        caption: "Consistent daily commits across personal, enterprise, and government repositories.",
        img: "assets/images/activity/github-contributions.png",
        link: "https://github.com/yunifp",
        handle: "@yunifp",
    },
    cards: [
        {
            platform: "GitHub",
            title: "132 Repositories",
            caption: "Fullstack web apps, mobile apps, microservices, AI prototypes, and experiments.",
            img: "assets/images/activity/github-repos.png",
            link: "https://github.com/yunifp?tab=repositories",
            handle: "@yunifp",
        },
        {
            platform: "GitLab",
            title: "84 Contributed · 129 Member Projects",
            caption: "Production enterprise & government repositories collaborated on via GitLab.",
            img: "assets/images/activity/gitlab-projects.png",
            link: "https://gitlab.com/darrenarmani",
            handle: "@darrenarmani",
        },
    ],
};

const motorcycledata = {
    issue: "ISSUE NO. 01 — GARAGE ARCHIVE",
    edition: "EST. 1996 • BRITISH CUSTOM",
    title: "MY MOTORCYCLES",
    subtitle: "1996 Engine · Built from Trash · British Style Custom",
    quote: "“Built from trash, wrench by wrench — reborn with classic British custom soul.”",
    story: "Outside of architecting enterprise software and government platforms, the garage is where I unwind. Built around a 1996 air-cooled single engine and salvaged parts, this motorcycle evolved from an early monochrome black-and-white build into a British Racing Green & White custom — complete with spoked wheels, fork gaiters, brushed metal side panels, wide chrome bars, and honest patina earned on the road.",
    badges: [
        { tag: "ENGINE", value: "1996 Engine" },
        { tag: "ORIGIN", value: "Built from Trash" },
        { tag: "STYLE", value: "British Style Custom" },
    ],
    specs: [
        { label: "Engine Base", value: "1996 Air-Cooled Single (Rebuilt)" },
        { label: "Build Concept", value: "Built from Trash / Salvaged Parts" },
        { label: "Design Style", value: "British Style Custom (Scrambler / Roadster)" },
        { label: "Tank & Paint", value: "Two-Tone British Racing Green & White" },
        { label: "Details", value: "Chrome Spoked Wheels, Fork Gaiters, Brushed Side Box & Ribbed Saddle" },
        { label: "Builder", value: "Yunif Putra Pradeka — Garage Built" },
    ],
    gallery: [
        {
            fig: "FIG. 01",
            layout: "portrait",
            title: "Still Alive — British Green Custom",
            caption: "Right-side profile beneath the weathered red steel bridge overlooking the dam, showcasing the British Racing Green & White tank, exposed 1996 engine, and brushed metal side box.",
            img: "assets/images/motor/moto-1.jpeg",
        },
        {
            fig: "FIG. 02",
            layout: "portrait",
            title: "Man & Machine by the Stone Dam",
            caption: "Full side profile against the stone embankment wall — vintage open-face brushed steel helmet, Jimi Hendrix tee, and the 1996 custom built for open roads.",
            img: "assets/images/motor/moto-2.jpeg",
        },
        {
            fig: "FIG. 03",
            layout: "portrait",
            title: "Open Road, Mountain Horizon",
            caption: "Standing beside the bike along the rock-lined reservoir road with misty mountain peaks rising in the distance.",
            img: "assets/images/motor/moto-3.jpeg",
        },
        {
            fig: "FIG. 04",
            layout: "portrait",
            title: "Stand & Salute on the Pegs",
            caption: "Rear-view pose standing tall on the footpegs and throwing a salute toward the hills — raw two-wheel freedom on the empty mountain strip.",
            img: "assets/images/motor/moto-4.jpeg",
        },
        {
            fig: "FIG. 05",
            layout: "portrait",
            title: "Midnight Under the Flyover — Jakarta",
            caption: "Late-night urban stop under the flyover across from Gama Tower — leaning back on the saddle in dark cuffed denim, boots, and punk tee.",
            img: "assets/images/motor/moto-5.jpeg",
        },
        {
            fig: "FIG. 06",
            layout: "portrait",
            title: "Front Three-Quarter — Night Stance",
            caption: "Low front-left night angle highlighting the classic round chrome headlamp, rubber fork gaiters, fat vintage-tread tire, and green-and-white tank.",
            img: "assets/images/motor/moto-6.jpeg",
        },
        {
            fig: "FIG. 07",
            layout: "portrait",
            title: "Rear Three-Quarter & Chrome Hardware",
            caption: "Left-side profile under warm streetlamps featuring the brushed open-face helmet atop the ribbed leather saddle, twin chrome shocks, and classic grab rail.",
            img: "assets/images/motor/moto-7.jpeg",
        },
        {
            fig: "FIG. 08",
            layout: "portrait",
            title: "High-Angle Silhouette & Cockpit Lines",
            caption: "Elevated top-down perspective tracing the sculpted teardrop tank, wide chrome pullback handlebars, underslung round mirror, and tight tail section.",
            img: "assets/images/motor/moto-8.jpeg",
        },
        {
            fig: "FIG. 09",
            layout: "portrait",
            title: "Streetlamp Shadows & Exhaust Line",
            caption: "Front-right stance parked beside the concrete ramp at night — highlighting the stainless megaphone exhaust, front disc rotor, and tall classic posture.",
            img: "assets/images/motor/moto-9.jpeg",
        },
        {
            fig: "FIG. 10",
            layout: "portrait",
            title: "Chrome Tail & Courtyard Wrenching",
            caption: "Rear-right garage angle focusing on the polished chrome rear fender, classic red taillight, twin rear springs, and stainless exhaust.",
            img: "assets/images/motor/moto-10.jpeg",
        },
        {
            fig: "FIG. 11",
            layout: "portrait",
            title: "Early Build — Night Curbside Portrait",
            caption: "Full vertical stance from the earlier monochrome black-and-white livery chapter, parked along a quiet tree-lined street at night.",
            img: "assets/images/motor/moto-11.jpeg",
        },
        {
            fig: "FIG. 12",
            layout: "portrait",
            title: "Close-Up — 1996 Air-Cooled Heart & Bars",
            caption: "Up-close detail of the 1996 air-cooled cylinder fins, wide chrome sweep handlebars, round chrome mirror, and black front fender with gaiters.",
            img: "assets/images/motor/moto-12.jpeg",
        },
        {
            fig: "FIG. 13",
            layout: "half",
            title: "Chapter I — Monochrome Black & White Livery",
            caption: "Wide front-right asphalt shot from the bike's earlier build phase before the British Racing Green repaint, rocking a classic black-and-white teardrop tank.",
            img: "assets/images/motor/moto-13.jpeg",
        },
        {
            fig: "FIG. 14",
            layout: "half",
            title: "Rider Hardware — Buckle, Denim & Brass Key",
            caption: "Off-the-saddle essentials: ornate vintage silver belt buckle on dark raw denim, red plaid flannel, and the custom brass motorcycle key on a beaded carabiner.",
            img: "assets/images/motor/moto-14.jpeg",
        },
    ],
};

export {
    meta,
    dataabout,
    datacertificate,
    dataportfolio,
    worktimeline,
    skills,
    services,
    introdata,
    contactConfig,
    socialprofils,
    codingactivity,
    motorcycledata,
    logotext,
};