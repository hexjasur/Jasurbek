export interface ProjectCaseStudy {
  problem: string;
  solution: string;
  contribution: string;
  decisions: string;
  outcome: string;
}

export interface ProjectScreenshot {
  src: string;
  alt: string;
}

export interface ProjectEntry {
  slug: string;
  title: string;
  eyebrow: string;
  tagline: string;
  description: string;
  longDescription: string;
  details: string[];
  tags: string[];
  caseStudy: ProjectCaseStudy;
  featured?: boolean;
  hasDownloads?: boolean;
  year: string;
  status: string;
  website?: string;
  repository?: string;
  image: string;
  imageAlt: string;
  screenshots?: ProjectScreenshot[];
}

/** Unified data store for all portfolio projects (index page, slug pages, OG cards). */
export const projectsList: ProjectEntry[] = [
  {
    slug: 'numeric-methods',
    title: 'Numeric Methods',
    eyebrow: 'Web, desktop and Android',
    tagline: 'Interactive algorithms. Step-by-step computation. Cross-platform.',
    description: 'An interactive laboratory for numerical methods and computational mathematics, designed to explain algorithms step by step with live charts, formula inspectors, and native binaries for Windows, Linux, and Android.',
    longDescription: `Numeric Methods is a cross-platform educational application that automates the tedious manual calculations students encounter in numerical analysis courses. Every algorithm shows its work — from initial setup through each iteration to the final result — so users can verify each step.

The project covers root-finding (bisection, Newton's method), interpolation, numerical integration (quadrature), and ODE solvers. Each method is presented with interactive inputs, live charts, step-by-step formula display, and exportable audit tables.`,
    details: [
      'Next.js 16, React 19 and Tailwind CSS 4',
      'Tauri v2 builds for Windows, Linux and Android',
      'Bisection, Newton, interpolation, quadrature and ODE solvers',
      'Interactive charts, formulas, audit tables and export tools',
    ],
    tags: ['Next.js 16', 'React 19', 'Tailwind CSS 4', 'Tauri v2', 'Rust', 'Open Source'],
    caseStudy: {
      problem: 'Solving numerical-method problems by hand can take hours, especially when finding roots requires many iterations or working through a long sequence of calculations.',
      solution: 'Numeric Methods automates these calculations and presents approximate results alongside exact or reference values where applicable, with step-by-step formulas, charts, and audit tables.',
      contribution: 'I built an interactive computational-mathematics application that helps users solve and inspect problems across root-finding, interpolation, quadrature, and ODE workflows.',
      decisions: 'I focused on making each calculation transparent rather than returning only a final answer. The application is available on the web, desktop, and Android.',
      outcome: 'The application reduces time spent on repetitive manual calculations and lets users focus more on understanding and verifying numerical methods.',
    },
    featured: true,
    hasDownloads: true,
    year: 'Mar 16, 2026 – Present',
    status: 'Active',
    website: 'https://sonli-usullar.uz',
    repository: 'https://github.com/hexjasur/numeric-methods',
    image: 'images/projects/nm/numeric-methods-main.webp',
    imageAlt: 'Numeric Methods application preview',
    screenshots: [
      { src: 'images/projects/nm/numeric-methods-home.webp', alt: 'Numeric Methods home preview' },
      { src: 'images/projects/nm/numeric-methods-ode.webp', alt: 'Numeric Methods ODE solver preview' },
    ],
  },
  {
    slug: 'three-buta',
    title: 'three-buta',
    eyebrow: 'Open-source npm library',
    tagline: 'Procedural 3D bushes. Real leaves and wind. Built for Three.js.',
    description: 'A procedural bush generator for Three.js, published on npm. Every leaf is real 3D geometry that moves in the wind, parts around players and objects, and can flower, carry berries or turn autumn orange.',
    longDescription: `three-buta is an open-source JavaScript library that grows 3D bushes in code. It needs no models or image files: branches, leaves, flowers, berries, and the bark and leaf textures are all generated at runtime. Buta is the Uzbek word for bush.

A bush sways in the wind on the GPU, grows out of the ground, and springs back after something moves through it. \`BushField\` draws hundreds of bushes with instancing and levels of detail, and the same seed always produces the same shape.

Install it from [npm](https://www.npmjs.com/package/three-buta) or try the presets in the live demo.`,
    details: [
      'Install with npm install three-buta three; Three.js r180+ is the only peer dependency',
      'Five presets: green, bloom, berry, autumn and dark',
      'GPU wind, growth animation and leaves that react to touch',
      '`BushField` instancing with levels of detail for large scenes',
      'About 13 KB gzipped, with TypeScript definitions included',
      'MIT licensed; releases are published to npm from GitHub Actions',
    ],
    tags: ['Three.js', 'JavaScript', 'WebGL', 'GLSL', 'Procedural', 'npm', 'Open Source'],
    caseStudy: {
      problem: 'Bushes in web 3D scenes are often flat picture cards or downloaded models: they fall apart in close-ups, stay still when a player walks through them, and every variation is another file.',
      solution: 'three-buta generates each bush in code from a preset and a seed, with folded leaf geometry, wind, contact reactions, and a separate instanced field for drawing many bushes.',
      contribution: 'I wrote the library, its TypeScript definitions, the demo site and the release pipeline. The idea of growing plants from sections and recursive branches was inspired by ez-tree; the code is written independently.',
      decisions: 'I draw textures in code so there is nothing to download, and offer four detail levels of the same shape, from about 440k triangles down to 1.5k, so distant bushes stay cheap.',
      outcome: 'The library is published on npm with a live demo, and it grows the 190 bushes in my Forest project.',
    },
    featured: true,
    hasDownloads: false,
    year: 'Dec 25, 2026 – Present',
    status: 'Active',
    website: 'https://hexjasur.github.io/three-buta/',
    repository: 'https://github.com/hexjasur/three-buta',
    image: 'images/projects/three-buta/three-buta-bush.webp',
    imageAlt: 'A procedural 3D bush with red berries made with three-buta',
    screenshots: [
      { src: 'images/projects/three-buta/three-buta-overview.webp', alt: 'three-buta title card with a berry bush and the npm install command' },
      { src: 'images/projects/three-buta/three-buta-presets.webp', alt: 'The green, bloom, berry, autumn and dark bush presets' },
    ],
  },
  {
    slug: 'forest-threejs',
    title: 'Forest (Three.js)',
    eyebrow: 'Browser 3D game',
    tagline: 'A wooded island. Dense meadow and real physics. Playable in the browser.',
    description: 'A small third-person forest game built with Three.js. Walk through a dense meadow, sit by the campfire, kick the ball, stack crates, swim and look for twelve mushrooms, on desktop or touch screens.',
    longDescription: `Forest is a third-person game that runs entirely in the browser. You play a hooded ranger on a wooded island with about 225,000 grass tufts, 230 trees and 190 bushes that react to the player and to thrown objects.

Rapier drives the physics, so balls can be thrown, crates stacked and barrels rolled into the sea. Weather and time of day can be changed, from a clear morning to a storm or falling snow.

The bushes come from my own library, [three-buta](/projects/three-buta/).`,
    details: [
      'Walk, run, jump, sneak, swim and sit, in first or third person',
      'About 225,000 grass tufts that sway in gusts and bend away from the player',
      '230 ez-tree trees and 190 three-buta bushes with three levels of detail',
      'Rapier physics for balls, crates and floating barrels',
      'Clear, cloudy, rain, storm, fog and snow weather with a day and night cycle',
      'Mini map, big map, compass and a twelve-mushroom hunt',
      'Quality presets and dynamic resolution; desktop and touch controls',
      'Sound generated with the Web Audio API, without audio files',
    ],
    tags: ['Three.js', 'JavaScript', 'WebGL', 'Rapier', 'Web Audio', 'Vite', 'Open Source'],
    caseStudy: {
      problem: 'A lush outdoor scene is expensive to render in a browser: grass, hundreds of trees, water and weather all compete for the same frame time.',
      solution: 'Forest combines instancing, three levels of detail for trees and bushes, quality presets and dynamic resolution, with a separate module for each area of the world.',
      contribution: 'I built the game around Three.js, with the player and its code-driven animation, the world, weather, physics and interface. Trees and meadow style build on ez-tree, and seated characters are Quaternius models.',
      decisions: 'Character animation is computed every frame instead of using clips, and all sound is synthesized with Web Audio, so there are no animation or audio files to load.',
      outcome: 'The game is playable online, and it put three-buta to work in a full scene with many bushes.',
    },
    featured: true,
    hasDownloads: false,
    year: 'Dec 13, 2026 – Present',
    status: 'Active',
    website: 'https://hexjasur.github.io/forest-threejs/',
    repository: 'https://github.com/hexjasur/forest-threejs',
    image: 'images/projects/forest/forest-scene.webp',
    imageAlt: 'The ranger approaching the campfire camp in Forest',
    screenshots: [
      { src: 'images/projects/forest/forest-title.webp', alt: 'Forest title screen' },
      { src: 'images/projects/forest/forest-running.webp', alt: 'The ranger running past the camp' },
    ],
  },
  {
    slug: 'yolnoma-app',
    title: 'Yolnoma-App',
    eyebrow: 'Desktop application',
    tagline: 'Developer workspace. Unified utilities. Tauri-powered.',
    description: 'A Tauri-powered desktop workspace that unifies developer utilities, network tools, media conversion, and local-first AI chat sessions into one lightweight native application.',
    longDescription: `Yolnoma is a native desktop application that unifies multiple developer workflows into a single polished experience. Instead of juggling separate apps for network tools, media conversion, AI chat, and developer utilities, Yolnoma brings them together with a cohesive interface and local-first data storage.

The application is built with React and TypeScript on the frontend, using Vite for fast iteration and Tailwind CSS for styling. The native layer is powered by Tauri v2 with Rust, providing system-level access while keeping the bundle size minimal compared to Electron-based alternatives.`,
    details: [
      'React, TypeScript, Vite and Tailwind CSS frontend',
      'Tauri v2 and Rust native desktop layer',
      'Local-first account and AI chat session storage',
      'Developer tools, network inspection and media workflows',
    ],
    tags: ['React', 'TypeScript', 'Tauri v2', 'Rust', 'Vite', 'Tailwind CSS', 'Open Source'],
    caseStudy: {
      problem: 'Useful developer, network, media, image, AI, and gaming utilities are often spread across separate apps, making everyday workflows feel fragmented.',
      solution: 'Yolnoma brings these utility categories together in a Tauri desktop workspace, with local-first storage for account data and AI chat sessions.',
      contribution: 'I built the application around a React and TypeScript interface, connected it to a Tauri v2 and Rust desktop layer, and brought multiple utility workflows into one product.',
      decisions: 'I chose a web-based React interface with Tauri for native desktop delivery, and kept key application data local-first rather than making the desktop workspace depend on a remote account service.',
      outcome: 'The result is a single desktop workspace for several everyday utility workflows, supported by a live web presence.',
    },
    featured: true,
    hasDownloads: false,
    year: 'Aug 10, 2026 – Present',
    status: 'Active',
    website: 'https://app.yolnoma.uz',
    repository: 'https://github.com/hexjasur/Yolnoma-App',
    image: 'images/projects/yolnoma-app/yolnoma-brand.webp',
    imageAlt: 'Yolnoma desktop workspace preview',
    screenshots: [
      { src: 'images/projects/yolnoma-app/yolnoma-dashboard.webp', alt: 'Yolnoma dashboard screenshot' },
      { src: 'images/projects/yolnoma-app/yolnoma-workspace.webp', alt: 'Yolnoma developer workspace screenshot' },
    ],
  },
  {
    slug: 'agents-md',
    title: 'AGENTS.md',
    eyebrow: 'CLI & Developer tooling',
    tagline: 'AI agent instructions. Distributed via npm. Engineering standards.',
    description: 'An active open-source CLI and documentation standard distributed via npm (@hexjasur/agents-md) for defining reproducible conventions, instructions, and workflows for autonomous AI coding agents across teams.',
    longDescription: `AGENTS.md is an active open-source developer tool distributed via npm that addresses the critical need for consistent AI-assisted coding workflows across software repositories. As autonomous AI coding agents become daily collaborators, having a standardized CLI to scaffold and maintain project rules, conventions, and agent skills is essential.

Distributed as the npm package \`@hexjasur/agents-md\`, the CLI allows developers to run \`npx -y @hexjasur/agents-md\` in any project directory to install customized \`AGENTS.md\` guidelines alongside specialized Agent Skills for React, TypeScript, Tauri, and CI/CD workflows without overwriting customized project files.

For a comprehensive walkthrough on installation, skill options, and update workflows, read the [AGENTS.md Installation & Usage Guide](/blog/agents-md-ai-project-guides/).`,
    details: [
      'Published and actively installable via npm: npx -y @hexjasur/agents-md',
      'Interactive CLI to scaffold AGENTS.md instructions and curated Agent Skills',
      'Step-by-step installation and usage guide: /blog/agents-md-ai-project-guides',
      'Keeps AI coding agents aligned with project conventions, architecture, and tests',
      'Non-destructive update engine that preserves custom guidelines during upgrades',
    ],
    tags: ['npm', 'CLI', 'Documentation', 'AI Coding', 'Engineering Standards', 'Open Source'],
    caseStudy: {
      problem: 'AI coding agents need reliable repository context and consistent project conventions; without shared instructions, setup and expectations can vary between projects.',
      solution: 'The repository documents how to install and maintain AGENTS.md instructions, with an emphasis on repeatable conventions and repository context.',
      contribution: 'I created a focused documentation resource for setting up and updating agent instructions so teams can make their AI-assisted engineering workflows more consistent.',
      decisions: 'I kept the project centered on practical repository-level guidance and reusable instructions, rather than building a separate application.',
      outcome: 'The result is a reusable reference for maintaining agent guidance across software repositories.',
    },
    featured: false,
    hasDownloads: false,
    year: 'Oct 15, 2026 – Present',
    status: 'Active',
    repository: 'https://github.com/hexjasur/AGENTS.md',
    image: 'images/projects/agents-md/agents-md-readme.webp',
    imageAlt: 'AGENTS.md documentation project',
    screenshots: [],
  },
  {
    slug: 'izgara-cafe',
    title: 'Izgara Cafe',
    eyebrow: 'Enterprise web application',
    tagline: 'Restaurant operations. Catalog automation. Secure Swagger API integration.',
    description: 'A dedicated administrative dashboard and product catalog automation system developed for Izgara Cafe, streamlining menu management, category structuring, and inventory workflows via secure HTTPS REST APIs.',
    longDescription: `Izgara Cafe is an enterprise-grade administrative and menu management platform designed to automate catalog operations, product listings, and category workflows for Izgara Cafe. Prior to this system, updating daily menu items, prices, and availability across service channels was a manual process prone to operational delays.

The platform was built and shipped by a dedicated three-person engineering team: a Project Manager, a Backend Developer, and myself as the Frontend Engineer. Spanning from March 30, 2025, to May 10, 2025, our team engineered a modern, responsive web application utilizing React, TypeScript, and shadcn/ui. I owned the complete client-side architecture, developing accessible UI components, integrating comprehensive REST API contracts documented via Swagger/OpenAPI, and implementing authenticated HTTPS workflows that give restaurant staff real-time control over their product ecosystem.`,
    details: [
      'Next.js, React and TypeScript client architecture styled with shadcn/ui and Tailwind CSS',
      'Automated menu catalog, category structuring, and pricing management with instant CRUD feedback',
      'Interactive data charts for visual sales, orders, and category metrics monitoring',
      'End-to-end REST API integration adhering strictly to Swagger/OpenAPI documentation',
      'Secure token authentication and role-based access control transmitted over HTTPS',
      'Engineered in a collaborative 3-person team: Project Manager, Frontend Developer (Jasurbek), and Backend Developer',
      'Delivered on schedule within strict deadline: March 30, 2025 – May 10, 2025',
    ],
    tags: ['Next.js', 'React', 'TypeScript', 'shadcn/ui', 'Tailwind CSS', 'Charts', 'Swagger API', 'HTTPS', 'REST Integration'],
    caseStudy: {
      problem: 'Izgara Cafe required a centralized, reliable system to manage its dynamic menu catalog. Updating items, modifier groups, and availability manually across shifts created bottlenecks and inconsistent menu representations.',
      solution: 'We engineered and deployed a dedicated web-based administration panel that centralizes all catalog operations with rapid CRUD workflows, input validation, interactive analytics charts, and real-time status indicators.',
      contribution: 'As the frontend engineer in a focused three-person team (Project Manager, Backend Engineer, and Frontend Engineer), I spearheaded the complete client application. I built the interface using Next.js, React, Tailwind CSS, and shadcn/ui, integrated all REST endpoints defined via Swagger, designed visual metric charts, implemented secure token-based session handling over HTTPS, and delivered an intuitive administrative UX tailored to daily cafe operations.',
      decisions: 'We chose Next.js, React, shadcn/ui, and Tailwind CSS to establish an accessible, production-grade design system with minimal bundle overhead. Integrating against Swagger/OpenAPI specifications ensured strict type safety between client requests and backend payloads, eliminating contract mismatches throughout the development sprint.',
      outcome: 'The system was successfully completed and delivered on deadline (March 30, 2025 – May 10, 2025). It eliminated manual menu update bottlenecks, cut catalog maintenance overhead, and provided Izgara Cafe with a resilient, secure platform for ongoing restaurant operations.',
    },
    featured: false,
    hasDownloads: false,
    year: 'Mar 30, 2025 – May 10, 2025',
    status: 'Completed',
    image: 'images/projects/izgara/izgara-admin-dashboard.webp',
    imageAlt: 'Izgara Cafe administrative dashboard preview',
    screenshots: [
      { src: 'images/projects/izgara/izgara-admin-login.webp', alt: 'Izgara Cafe secure admin login interface' },
      { src: 'images/projects/izgara/izgara-admin-products.webp', alt: 'Izgara Cafe product and catalog management table' },
    ],
  },
];

export const projectsMap: Record<string, ProjectEntry> = Object.fromEntries(
  projectsList.map((p) => [p.slug, p])
);
