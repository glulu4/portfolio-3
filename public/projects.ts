export enum Skill {
  UI = "UI",
  UX = "UX",
  FullStack = "Full Stack",
  DesignSystem = "Design System",
  Development = "Development",
  MotionDesign = "Motion Design",
  Branding = "Branding",
  Visual = "Visual"
}

export enum Category {
  MobileApp = "Mobile app",
  DesktopApp = "Desktop app",
  Website = "Website",
  Script = "Script",
  Dashboard = "Dashboard",
  Programming = "Programming",
}

export const projects = [
  {
    title: "Lulu Web Studio",
    summary: "Website for my freelance web design business",
    skills: [Skill.UI, Skill.UX, Skill.FullStack], // Inferred from React and Tailwind
    category: Category.Website,
    link: "https://www.luluwebstudio.com",
    description: `
      Lulu Web Studio is a website I built for my freelance web design business using React and Tailwind CSS.
      The site features a clean, modern design with a focus on showcasing my portfolio and services.
      It includes sections for my work, client testimonials, and a contact form for potential clients to reach out.
    `,
  },
  {
    title: "Quantified",
    summary: "Health tracking app built with React Native and Firebase",
    skills: [Skill.UI, Skill.UX, Skill.FullStack], // Inferred from React Native and Firebase
    category: Category.MobileApp,
    link: null,
    description: `
      Quantified is a mobile health tracking app built with React Native and Firebase.
      The app is designed to allow users to track, analyze, and visualize their health metrics in a more holistic way.
      Code available upon request
    `,
  },
  {
    title: "Screenshot Auto-Renamer",
    summary: "Rust tool that names screenshots with OpenAI Vision",
    skills: [Skill.Development],
    category: Category.DesktopApp,
    link: null,
    description: `
        A Rust desktop tool that watches the system for new screenshots and automatically renames them using 
        OpenAI Vision API-generated descriptions. The app uses async file system watchers and HTTP clients, 
        and is designed for efficiency and non-blocking performance. Built as a learning project to explore 
        systems programming, async Rust, and OpenAI API integration. Code available upon request.
      `,
  },
  {
    title: "Currency Arbitrage Detector",
    summary: "C++ Bellman-Ford search for currency arbitrage",
    skills: [Skill.Development],
    category: Category.Programming,
    link: null,
    description: `
    Currency Arbitrage Detector is a C++ program designed to find arbitrage opportunities between currency exchange rates.
    I built the program using Boost for handling HTTP requests to fetch real-time currency data, and implemented the Bellman-Ford algorithm to detect negative cycles indicating arbitrage opportunities.
    This project was mainly a personal learning exercise to deepen my understanding of C++, graph algorithms, and real-world financial applications.
    Code available upon request.
  `,
  },

  {
    title: "Receipt Budget Tracker",
    summary: "Receipt-scanning expense tracker for small restaurants",
    skills: [Skill.UI, Skill.FullStack], // Inferred from React Native and Flask
    category: Category.MobileApp,
    link: null,
    description: `
      A mobile app that scans receipts and tracks expenses using React Native and Flask.
      Implements Azure Document Intelligence for receipt scanning to help small restaurants with soda tax tracking.
    `,
  },
  {
    title: "Bouncing DVD Logo",
    summary: "The classic bouncing DVD logo, rebuilt in React",
    skills: [Skill.UI], // Inferred from React
    category: Category.Website,
    link: `/dvd`,
    description: `
      Recreated the classic bouncing DVD logo using React.
    `,
  },
  {
    title: "Snap App",
    summary: "Flutter productivity web app built with MVVM",
    skills: [Skill.UI, Skill.Development], // Inferred from Flutter
    category: Category.Website,
    link: null,
    description: `
      A Flutter productivity web app designed under MVVM principles, a class project with collaborators.
      Code on GitHub.
    `,
  },
  {
    title: "ML Complex Word Classifier",
    summary: "Naive Bayes and logistic regression word classifier",
    skills: [Skill.Development], // Inferred from Python
    category: Category.Script,
    link: null,
    description: `
      A Naive Bayes/Logistic Regression model to predict complex words based on length and occurrence.
      Code on GitHub.
    `,
  },
  {
    title: "Python Bank Statement Parser",
    summary: "Turns PDF bank statements into Pandas DataFrames",
    skills: [Skill.Development], // Inferred from Python
    category: Category.Script,
    link: "https://example.com/python-parser",
    description: `
      Python scripts to analyze PDF bank statements, exporting data into Pandas DataFrames for financial analysis.
    `,
  },
  {
    title: "Python Invoice Parser",
    summary: "Freelance script that converts invoices and applies taxes",
    skills: [Skill.Development],
    category: Category.Script,
    link: "https://example.com/python-parser",
    description: `
      I was hired as a freelancer to create a python script to convert invoices from one format to another and apply taxes where necessary.
    `,
  },
  {
    title: "Tableau Interactive Dashboard",
    summary: "Freelance Tableau dashboard for nursing home data",
    skills: [Skill.Visual], // Inferred from Tableau
    category: Category.Dashboard,
    link: "https://example.com/tableau-dashboard",
    description: `
      I was hired as a freelancer to create an interactive Tableau dashboard for nursing home data analysis, with filters and custom visualizations.
    `,
  },
];


export type ProjectData = typeof projects[number];