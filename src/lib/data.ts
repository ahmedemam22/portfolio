export const profile = {
  name: "Ahmed Emam",
  role: "Senior Flutter Developer",
  badge: "MOBILE SOFTWARE ENGINEER",
  headlineTop: "I build performant",
  headlineAccent: "cross-platform mobile apps.",
  intro:
    "Hi, I'm Ahmed Emam. I'm a Senior Software Engineer with 6+ years of experience specializing in Flutter and cross-platform development — shipping production apps across fintech, edtech, entertainment, and marketplaces — focused on architecture, performance, and scale.",
  email: "a.emam3920@gmail.com",
  phone: "+20 111 280 7193",
  whatsapp: "https://wa.me/201112807193",
  location: "Cairo, Egypt",
  github: "https://github.com/ahmedemam22",
  linkedin: "https://www.linkedin.com/in/ahmed-emam-969b44176/",
  cvHref: "/cv.pdf",
};

export const education = {
  degree: "Bachelor's Degree in Computers and Artificial Intelligence",
  school: "Cairo University",
  location: "Giza, Egypt",
  year: "2019",
};

export const stats = [
  {
    title: "6+ Years Experience",
    description: "Specializing in Flutter, web, and cross-platform development.",
  },
  {
    title: "Leadership",
    description: "Proven track record acting as team lead and mentoring developers.",
  },
  {
    title: "CI/CD & Testing",
    description: "Expertise in CI/CD pipelines and comprehensive test coverage.",
  },
  {
    title: "Agile Environments",
    description: "Demonstrated expertise in Agile and collaborative development.",
  },
];

export type Experience = {
  company: string;
  role: string;
  period: string;
  points: string[];
};

export const experience: Experience[] = [
  {
    company: "Inovola",
    role: "Senior Flutter Developer / Acting Team Lead",
    period: "12/2025 – Present",
    points: [
      "Led development of scalable cross-platform fintech applications.",
      "Architected and delivered high-performance mobile solutions using Flutter, focusing on secure financial workflows including onboarding, multi-stage KYC verification, payment processing, and real-time transaction management.",
    ],
  },
  {
    company: "Nahdet Misr Publishing Group",
    role: "Senior Flutter Developer",
    period: "06/2023 – 12/2025",
    points: [
      "Led mobile development initiatives for one of Egypt's largest educational technology companies, focusing on scalable cross-platform solutions.",
      "Architected and developed enterprise-level applications.",
    ],
  },
  {
    company: "iLEAD Integrated Solutions",
    role: "Mid-Senior Flutter Developer",
    period: "06/2022 – 06/2023",
    points: [
      "Developed and maintained enterprise applications.",
      "Reduced API response time by 40% with caching.",
      "Implemented state management, reducing memory usage by 35%.",
      "Mentored junior developers.",
    ],
  },
  {
    company: "Golden Saudi Company",
    role: "Mid-Level Flutter Developer",
    period: "06/2021 – 05/2022",
    points: [
      "Launched applications in the Saudi market.",
      "Implemented location-based services, reducing user matching time by 45%.",
      "Developed offline-first architecture for low-connectivity areas.",
    ],
  },
  {
    company: "Raito-tec",
    role: "Junior Flutter Developer",
    period: "06/2020 – 05/2021",
    points: [
      "Developed and maintained 3 production applications.",
      "Implemented RESTful API integrations.",
      "Participated in full software development lifecycle.",
    ],
  },
  {
    company: "Smart Pan",
    role: "Android Developer",
    period: "10/2019 – 01/2020",
    points: [
      "Developed native Android applications.",
      "Implemented material design principles.",
      "Worked with SQLite databases.",
    ],
  },
];

export type Walkthrough = {
  label: string;
  videoSrc: string;
};

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  tags: string[];
  links?: { label: string; href: string }[];
  featured?: boolean;
  // Case-study page fields — fill these in per project. Any left undefined
  // fall back to `description` (overview) or are hidden entirely (capabilities/architecture/githubUrl).
  overview?: string;
  capabilities?: string[];
  architecture?: string;
  githubUrl?: string;
  walkthroughs?: Walkthrough[];
};

export const projects: Project[] = [
  {
    slug: "madfu",
    name: "MADFU | Shop Today, Pay Later",
    tagline: "BNPL consumer & partner apps",
    description:
      "Developed and led two Flutter applications for Madfu: a Buy Now, Pay Later consumer app and a Partner app for merchants. Implemented onboarding, KYC, payments, order management, and real-time transaction tracking, focused on performance, security, and scalable architecture.",
    tags: ["Flutter", "iOS & Android", "KYC", "Payments", "Security"],
    featured: true,
    links: [
      {
        label: "Consumer (App Store)",
        href: "https://apps.apple.com/us/app/madfu-shop-today-pay-later/id1658723268",
      },
      {
        label: "Consumer (Play Store)",
        href: "https://play.google.com/store/apps/details?id=com.sa.app.madfuser",
      },
      {
        label: "Partner (App Store)",
        href: "https://apps.apple.com/us/app/madfu-partner/id6446491621",
      },
      {
        label: "Partner (Play Store)",
        href: "https://play.google.com/store/apps/details?id=com.madfumerchantapp",
      },
    ],
    walkthroughs: [
      { label: "Consumer App Walkthrough", videoSrc: "/videos/madfu/consumer.mp4" },
      { label: "Partner App Walkthrough", videoSrc: "/videos/madfu/partner.mp4" },
    ],
  },
  {
    slug: "guard-kit",
    name: "Guard_Kit",
    tagline: "Flutter security plugin",
    description:
      "Published an open-source Flutter plugin providing mobile security primitives for Android & iOS: root/jailbreak detection, developer mode detection, emulator detection, SSL certificate pinning, and screenshot prevention. Built with Clean Architecture and SOLID principles, supporting constructor injection for full testability.",
    tags: ["Flutter Plugin", "Clean Architecture", "SOLID", "Open Source"],
    links: [{ label: "pub.dev", href: "https://pub.dev/packages/guard_kit" }],
    featured: true,
    walkthroughs: [{ label: "Plugin Demo", videoSrc: "/videos/guard-kit/demo.mp4" }],
  },
  {
    slug: "aladwaa",
    name: "Aladwaa Education Platform",
    tagline: "100,000+ students",
    description:
      "Comprehensive educational platform serving 100,000+ students across Egypt's Ministry of Education curricula (Grade 4–12).",
    tags: ["Flutter", "EdTech", "Scale"],
    links: [
      {
        label: "App Store",
        href: "https://apps.apple.com/eg/app/aladwaa-education/id1540942437",
      },
      {
        label: "Play Store",
        href: "https://play.google.com/store/apps/details?id=com.nahdetmisr.adwaa",
      },
    ],
    walkthroughs: [{ label: "App Walkthrough", videoSrc: "/videos/aladwaa/walkthrough.mp4" }],
  },
  {
    slug: "ie-learn",
    name: "IE-Learn",
    tagline: "Real-time e-learning",
    description:
      "A real-time e-learning platform enabling interactive classes with features for collaboration and assessment.",
    tags: ["Flutter", "WebSocket", "Real-time"],
    links: [
      { label: "App Store", href: "https://apps.apple.com/eg/app/ie-learn/id6476888667" },
      {
        label: "Play Store",
        href: "https://play.google.com/store/apps/details?id=com.fajebdaa.ielearn",
      },
    ],
    walkthroughs: [{ label: "App Walkthrough", videoSrc: "/videos/ie-learn/walkthrough.mp4" }],
  },
  {
    slug: "top-tato",
    name: "TOP TATO",
    tagline: "Luxury women's fashion e-commerce",
    description:
      "E-commerce app for Top Tattoo, a luxury women's fashion brand by Saudi designer Nafisa Al-Kaf, featuring a 10,000+ product catalog and fast delivery.",
    tags: ["Android Native", "E-commerce", "Payments"],
    links: [
      {
        label: "Play Store",
        href: "https://play.google.com/store/apps/details?id=com.sharqtech.toptato",
      },
    ],
    walkthroughs: [{ label: "App Walkthrough", videoSrc: "/videos/top-tato/walkthrough.mp4" }],
  },
];

export const aboutFeatures = [
  {
    title: "Multi-Domain Shipping",
    description:
      "Delivered production apps across fintech, edtech, entertainment, and marketplaces, adapting architecture to each domain's constraints.",
  },
  {
    title: "Team Leadership",
    description:
      "Acting Team Lead experience owning architecture decisions and mentoring developers across projects.",
  },
  {
    title: "Cross-Platform Depth",
    description:
      "6+ years shipping Flutter apps end-to-end, from native Android roots to modern cross-platform architecture.",
  },
];

export type SkillGroup = {
  category: string;
  skills: string[];
};

export const skills: SkillGroup[] = [
  {
    category: "Core Technologies",
    skills: [
      "Flutter (6 years commercial)",
      "Dart & Web Applications",
      "Android Native (Java/Kotlin)",
      "Cross-platform Development",
      "MVVM / MVP / MVC",
    ],
  },
  {
    category: "Development & Testing",
    skills: [
      "State Management (BLoC, Provider, GetX, Riverpod)",
      "Unit Testing & TDD",
      "CI/CD Pipelines",
    ],
  },
  {
    category: "Integration & Services",
    skills: [
      "Firebase Suite (Auth, Firestore, FCM, Analytics)",
      "RESTful APIs (HTTP, Dio)",
      "Real-time Communications (WebSocket, Pusher)",
      "Payment Gateway Integration",
      "Maps & Location Services",
    ],
  },
  {
    category: "Tools & Platforms",
    skills: [
      "Jira, Azure, Trello",
      "Postman, Swagger",
      "Figma, Adobe XD",
      "Firebase, Google Cloud Platform",
      "Agile / Scrum",
    ],
  },
];

export const leadership = {
  intro:
    "Owning architecture decisions as Acting Team Lead, and growing engineers through hands-on mentorship.",
  roles: [
    {
      tag: "TEAM LEAD",
      org: "Inovola",
      title: "Acting Team Lead, Senior Flutter Developer",
      description:
        "Leading the development of scalable cross-platform fintech applications, owning architecture for secure financial workflows.",
    },
    {
      tag: "MENTOR",
      org: "iLEAD Integrated Solutions",
      title: "Mentored Junior Developers",
      description:
        "Guided junior engineers on Flutter fundamentals, state management, and code review practices while delivering enterprise applications.",
    },
  ],
  highlights: [
    "Reduced API response time by 40% with caching",
    "Reduced memory usage by 35% via state management improvements",
    "Reduced user matching time by 45% with location-based services",
  ],
};
