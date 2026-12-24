// Everything you are likely to edit lives in this file.

export const PERSON = {
  first: "SUVETHA",
  full: "Suvetha Kathiravan",
  tagline: "Software with a story",
  email: "suvethakathiravan@gmail.com",
  github: "https://github.com/suvethakathiravan",
  linkedin: "https://www.linkedin.com/in/suvetha-kathiravan-7478b031a/",
};

export const EMAILJS = {
  serviceId: "service_97jaizd",
  templateId: "template_cwokksp",
  publicKey: "OTHrJmyvFmXMTqwMX",
};

// Buttons on the menu's remote. `key` is the button style, `preview` the picture
// on the TV (src/lib/previews.js).
export const NAV = [
  { label: "Home", target: "#top", preview: "home", key: "small red" },
  { label: "Credits", target: "#credits", preview: "credits", key: "small" },
  { label: "Works", target: "#works", preview: "works", key: "wide" },
  { label: "About", target: "#about", preview: "about", key: "wide" },
  { label: "Services", target: "#services", preview: "services", key: "wide" },
  { label: "Journey", target: "#journey", preview: "journey", key: "wide" },
  { label: "Contact", target: "#contact", preview: "contact", key: "wide" },
];

// `channel` picks the animated artwork in src/lib/channels.js
// `logline` is the one-sentence story shown under the title.
export const PROJECTS = [
  {
    channel: "apk",
    short: "APKSENTRY",
    title: "ApkSentry: Fraudulent APK Analysis & Risk Scoring",
    year: "2026",
    award: "Best Paper",
    logline: "A fake app walks into your phone. Someone has to check its papers.",
    description:
      "A GenAI-augmented machine learning system that analyzes Android APKs and gives each one a risk score, so fraudulent apps get flagged. I delivered a working client-side demo at the first project review, then presented the work as a conference paper at SCOFT 2026, where it won the Best Paper Award.",
    tags: ["GenAI", "Machine Learning", "JavaScript"],
    metric: "Best Paper Award, SCOFT 2026",
  },
  {
    channel: "mule",
    short: "MULE ACCOUNTS",
    title: "Mule Account Detection Engine",
    year: "2026",
    logline: "9,082 ordinary-looking accounts. A few of them are lying.",
    description:
      "Banks lose real money to mule accounts that look ordinary right up until the transaction pattern gives them away. At CDAC I built a fraud-detection pipeline on 9,082 accounts and 3,925 features, where only 0.89% of cases were the ones that mattered. I removed target leakage, cut the features to 2,910, and compared five models until a tuned LightGBM could tell the difference. SHAP then showed why each account was flagged, so the flags could be trusted.",
    tags: ["LightGBM", "XGBoost", "GraphSAGE", "Isolation Forest", "Autoencoder", "SHAP"],
    metric: "95% precision, 93.8% recall, F1 94.4%",
  },
  {
    channel: "rag",
    short: "CA-RAG",
    title: "Confidence-Aware RAG",
    year: "Ongoing research",
    logline: "The narrator is unreliable. Teach it to notice when it's guessing.",
    description:
      "Language models can tell a convincing story that isn't true. I'm researching a confidence-aware approach to retrieval-augmented generation that uses retrieval gap scores to reduce those hallucinations.",
    tags: ["Python", "LLMs", "Retrieval-Augmented Generation"],
    metric: "Research in progress",
  },
  {
    channel: "brain",
    short: "BRAIN MRI",
    title: "Brain Tumor MRI Classifier",
    year: "2026",
    logline: "Four models audition for one very serious role.",
    description:
      "At CDAC I benchmarked ANN, CNN, EfficientNetB0 and ResNet50 on four-class brain MRI data. Naive transfer learning reached 79.9% and a custom CNN reached 88.1%. The part went to ResNet50, but only after I fine-tuned its last 20 layers.",
    tags: ["TensorFlow", "Keras", "Transfer Learning"],
    metric: "91.0% test accuracy",
  },
  {
    channel: "lost",
    short: "LOST & FOUND",
    title: "Lost & Found Web Application",
    year: "2025",
    logline: "An umbrella goes missing on campus. This time it makes it home.",
    description:
      "Campus lost-and-found usually means a notice board and a lot of hoping. I built a proper web app instead: secure logins, categories, and search over 200+ records, so finding your umbrella stops depending on who you happen to ask.",
    tags: ["Java", "MySQL", "HTML", "CSS"],
    metric: "200+ records managed",
  },
  {
    channel: "finance",
    short: "MONEY TRACKER",
    title: "Finance Tracker Application",
    year: "2025",
    logline: "It's the end of the month. Where did the money go?",
    description:
      "Budgeting apps built for salaried adults rarely fit a student's actual spending. This one did: real-time balances, category tracking, and budget limits shaped around how students actually spend and save.",
    tags: ["Python", "MySQL"],
    metric: "Real-time balance tracking",
  },
];

export const BIO =
  "I think in designs and I work through storytelling. Before I write any code, I want to know who it's for, what goes wrong for them, and how it should end. Then I engineer it that way.";

export const TOOLS = ["Python", "React", "Figma", "TensorFlow", "Photoshop", "Java", "LightGBM", "Node.js", "Canva", "SQL", "Spring Boot", "Tableau", "MongoDB", "AWS"];

export const SERVICES = [
  {
    word: "DESIGN",
    title: "Design & Storytelling",
    blurb: "This is where I start, even when the project is mostly code.",
    items: [
      "Interfaces that read like a story",
      "Branding and visual strategy",
      "Prototypes fast enough to test ideas",
      "Identities with a point of view",
    ],
  },
  {
    word: "SOFTWARE",
    title: "Software Engineering",
    blurb: "Websites and apps for real clients, from first conversation to launch.",
    items: [
      "Full-stack builds, start to finish",
      "Content systems clients can run themselves",
      "SEO, so the work gets found",
      "Documentation people willingly read",
    ],
  },
  {
    word: "AI & ML",
    title: "Machine Learning & GenAI",
    blurb: "Models that are accurate, and that can explain themselves.",
    items: [
      "Fraud detection and risk scoring",
      "Deep learning for medical images",
      "Making language models guess less",
      "Handling the messy, imbalanced cases",
    ],
  },
  {
    word: "DATA",
    title: "Data & Analytics",
    blurb: "Finding the plot inside raw, messy data.",
    items: [
      "Pipelines that scale with the data",
      "Features that actually mean something",
      "Clarity from big, noisy datasets",
      "Dashboards in Power BI and Tableau",
    ],
  },
];

export const PROCESS = [
  { title: "Meet the character", text: "Who is this for, and what is getting in their way? I dig into the real problem before reaching for a model or a tool." },
  { title: "Draw the storyboard", text: "I think in pictures, so I sketch the whole experience first: what people see, what they feel, and what happens next." },
  { title: "Build the world", text: "Then I engineer it properly. Data pipeline, model, backend or interface, the same standard throughout." },
  { title: "Edit the final cut", text: "I test, tune, and cut anything that doesn't move the story forward, until someone else can understand it and trust it." },
];

// `link` is optional.
export const JOURNEY = [
  {
    channel: "trophy",
    date: "Nov 2026",
    title: "Best Paper Award, SCOFT 2026",
    text: "Won for ApkSentry at the International Conference on Smart Computing, Optimization, and Future Technologies, Saveetha Engineering College.",
  },
  {
    channel: "browser",
    date: "Aug 2026 to now",
    title: "Lead Developer, Build Krew",
    text: "I run client websites and apps end to end at our web, app and AI studio: scoping, design, development and launch. That includes a site for G Drive with its own CMS and SEO.",
    link: { label: "Visit Build Krew", href: "https://buildkrew.vercel.app" },
  },
  {
    channel: "chip",
    date: "Jun to Jul 2026",
    title: "AI/ML Intern, CDAC",
    text: "Two months at the Centre for Development of Advanced Computing, split between fraud detection and medical imaging.",
  },
  {
    channel: "posters",
    date: "Design leadership",
    title: "Lead Designer, 99th Floor",
    text: "Led a team of 5 designers across branding, visual strategy and digital design.",
  },
  {
    channel: "shapes",
    date: "2024 to 2026",
    title: "Freelance Graphic Design",
    text: "Branding and visual identity work, for people who wanted a designer who also understands how the thing gets built.",
  },
  {
    channel: "search",
    date: "2026",
    title: "SEO Specialist, Etisalar",
    text: "Handling on-page and content SEO work for Etisalar. Making sure good work still gets found.",
  },
  {
    channel: "globe",
    date: "2026",
    title: "Model United Nations",
    text: "Under Secretary General of SRMRMUN'26, leading operations for 200+ participants. Chairperson at B2AMUN'26, Secretary of MUNSOC, and 20+ conferences with multiple awards.",
  },
];

// Rolls like the end credits of a film: [role, names]
export const CREDITS = [
  ["Studying at", ["SRM Institute of Science and Technology", "B.Tech CSE, Big Data Analytics", "2024 to 2028, CGPA 9.20"]],
  ["Languages", ["Python, Java, C, C++", "SQL, JavaScript"]],
  ["ML and GenAI", ["TensorFlow/Keras, Scikit-learn", "XGBoost, LightGBM, SHAP", "Pandas, NumPy, LLMs, RAG"]],
  ["Web and databases", ["React, Node.js, Spring Boot", "HTML, CSS, Tailwind CSS", "MySQL, MongoDB"]],
  ["Art department", ["Figma, Photoshop, Canva"]],
  ["Tools and cloud", ["Git, GitHub, Vite, AWS", "Power BI, Tableau, Excel"]],
  ["Event organizer", ["Hackverse"]],
  ["Certified by", ["AWS Academy: Machine Learning Foundations", "Google: Advanced Data Analytics", "IBM: Getting Started With AI", "NPTEL, IIT Madras: Introduction to Operating Systems", "NPTEL, IIT Kanpur: Edge Computing", "MongoDB 101 Workshop"]],
];
