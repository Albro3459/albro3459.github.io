export type ProjectScreenshot = {
  file: string;
  alt: string;
  caption: string;
  width?: number;
  height?: number;
};

export type DeveloperTool = {
  name: string;
  group: 'Remote & browser' | 'Agent utilities';
  summary: string;
  description: string;
  repository: string;
  caseStudy?: string;
  destination?: { label: string; url: string };
  credit?: string;
};

export const developerTools: DeveloperTool[] = [
  {
    name: 'CodeWarp',
    group: 'Remote & browser',
    summary: 'Browser coding workspace',
    description: 'A T3 Code fork with Warp terminals that survive browser refreshes and a file panel for browsing and editing over SSH.',
    repository: 'https://github.com/Albro3459/CodeWarp',
    caseStudy: '/projects/codewarp/',
  },
  {
    name: 'CodeLaunch',
    group: 'Remote & browser',
    summary: 'Remote access setup',
    description: 'Setup automation and documentation for remote access to T3 Code or CodeWarp, with optional Cloudflare Tunnel and Access integration.',
    repository: 'https://github.com/Albro3459/CodeLaunch',
    caseStudy: '/projects/codelaunch/',
  },
  {
    name: 'br0wser',
    group: 'Remote & browser',
    summary: 'Persistent Chrome sessions',
    description: 'A CLI that lets coding agents reconnect to Chrome through the DevTools Protocol while preserving tabs, cookies, and signed-in sessions.',
    repository: 'https://github.com/Albro3459/br0wser',
    caseStudy: '/projects/br0wser/',
    destination: { label: 'npm package', url: 'https://www.npmjs.com/package/@albro3459/br0wser' },
  },
  {
    name: 't3-profile',
    group: 'Agent utilities',
    summary: 'AI coding profiles',
    description: 'A CLI for managing multiple Claude and Codex profiles in T3 Code, keeping authentication separate while optionally sharing configuration and skills.',
    repository: 'https://github.com/Albro3459/t3-profile',
    destination: { label: 'npm package', url: 'https://www.npmjs.com/package/@albro3459/t3-profile' },
  },
  {
    name: 't3-thread',
    group: 'Agent utilities',
    summary: 'T3 Code chat history',
    description: 'Read-only T3 Code conversation retrieval through a Node.js CLI and ESM API, with SQLite access, bounded history, and versioned JSON and JSONL output.',
    repository: 'https://github.com/Albro3459/t3-thread',
    caseStudy: '/projects/t3-thread/',
    destination: { label: 'npm package', url: 'https://www.npmjs.com/package/@albro3459/t3-thread' },
  },
  {
    name: 'codex-thread',
    group: 'Agent utilities',
    summary: 'Codex chat history',
    description: 'A CLI for finding and reading local Codex conversations through a private app-server process, including selected turns and subagent relationships.',
    repository: 'https://github.com/Albro3459/codex-thread',
    destination: { label: 'npm package', url: 'https://www.npmjs.com/package/@albro3459/codex-thread' },
  },
  {
    name: 'VS Code Debugger MCP',
    group: 'Agent utilities',
    summary: 'Agent-assisted debugging',
    description: 'A maintained fork of the VS Code debugger extension, with updated MCP transports, client configuration, and fixes for agent debugging workflows.',
    repository: 'https://github.com/Albro3459/VsCodeDebugger-MCP',
    destination: { label: 'VS Code Marketplace', url: 'https://marketplace.visualstudio.com/items?itemName=Albro3459.mcp-vscode-debugger' },
    credit: 'Maintained fork of NyxJae/VsCodeDebugger-MCP. The original extension is credited in the repository.',
  },
];

export type Project = {
  slug: string;
  name: string;
  category: 'Applications' | 'Developer tools';
  kind: string;
  headline: string;
  description: string;
  tags: string[];
  repository?: string;
  isFeatured?: boolean;
  destination?: { label: string; url: string };
  intro: string;
  role: string;
  highlights: { title: string; description: string; link?: { label: string; url: string } }[];
  images: ProjectScreenshot[];
  tools?: DeveloperTool[];
  credit?: string;
};

export const projects: Project[] = [
  {
    slug: 'cloudgateway', name: 'CloudGateway', category: 'Applications', kind: 'CLOUD INFRASTRUCTURE · NATIVE APPS',
    headline: 'Multi-region WireGuard VPN service',
    description: 'Multi-region WireGuard VPN service with web, iOS, macOS, and command-line clients.',
    tags: ['Swift', 'React', 'Python', 'Oracle Cloud'], repository: 'https://github.com/Albro3459/CloudGateway',
    destination: { label: 'Visit website', url: 'https://www.gocloudlaunch.com/' },
    intro: 'Built a multi-region WireGuard mesh VPN with IPv4/IPv6 tunnels, a React dashboard, native Swift iOS and macOS clients, and a CLI for macOS and Linux. The backend uses FastAPI, Firebase authentication, and Terraform-managed Oracle Cloud infrastructure.',
    role: 'Full-stack development, native clients & infrastructure',
    highlights: [
      { title: 'Web and native clients', description: 'Developed the web dashboard, native iOS and macOS clients, and CLI. The macOS app and CLI share authentication, client inventory, and connection state.' },
      { title: 'Regional infrastructure', description: 'Terraform-managed OCI hosts run regional WireGuard servers. FastAPI handles the control plane, with Firebase Auth and Firestore managing accounts, clients, and desired peer state.' },
      { title: 'Access control and regional networking', description: 'Account-scoped ACLs isolate clients across regions, while a WireGuard mesh connects authorized devices. Ad blocking and DNS-over-TLS forwarding handle DNS traffic. Cloudflare and Caddy front the regional APIs.' },
      { title: 'CloudLaunch origins', description: 'CloudGateway grew from CloudLaunch, my AWS deployment platform. CloudLaunch automated regional network setup, AMI distribution, server deployment, and resource cleanup, using a WireGuard VPN as its example product.', link: { label: 'View CloudLaunch', url: 'https://github.com/Albro3459/CloudLaunch' } },
    ],
    images: [
      { file: 'cloudgateway-web', alt: 'CloudGateway web dashboard with region selection and VPN client management', caption: 'Web dashboard for region selection and client configuration.' },
      { file: 'cloudgateway-ios', alt: 'CloudGateway native iOS VPN dashboard', caption: 'A native iOS client for managing and connecting VPN profiles.' },
      { file: 'cloudgateway-mac', alt: 'CloudGateway macOS menu showing connected status and regions', caption: 'Connect and manage clients directly from the macOS menu bar.' },
    ],
  },
  {
    slug: 'streamtrack', name: 'StreamTrack', category: 'Applications', kind: 'MOBILE APP · ENTERTAINMENT',
    headline: 'Movie and TV discovery app',
    description: 'React Native movie and TV discovery app with streaming availability, watchlists, and a .NET API on AWS.',
    tags: ['React Native', 'TypeScript', 'C# / .NET', 'Firebase'], repository: 'https://github.com/Albro3459/StreamTrack',
    destination: { label: 'View on the App Store', url: 'https://apps.apple.com/us/app/streamtracker/id6770622039' },
    intro: 'Shipped a React Native/TypeScript movie and TV discovery app with streaming availability, title details, personal watchlists, and Firebase authentication. Deployed its C#/.NET API and PostgreSQL on AWS EC2 with Docker and a Caddy reverse proxy, plus an AWS Lambda function for streaming availability.',
    role: 'Mobile app, API development & cloud deployment',
    highlights: [
      { title: 'Discovery and watchlists', description: 'Implemented movie and TV discovery, title details, streaming availability, and personal watchlists in the mobile app.' },
      { title: 'API and content pipeline', description: 'The TypeScript and Expo frontend uses Firebase authentication. A C#/.NET API handles content, while an AWS Lambda function fetches popular streaming titles.' },
      { title: 'Cloud deployment', description: 'The API and PostgreSQL run on an AWS EC2 VM with Docker and a Caddy reverse proxy.' },
    ],
    images: [
      { file: 'streamtrack-discover', alt: 'StreamTrack discovery screen with movie and television recommendations', caption: 'Movie and TV discovery screen.' },
      { file: 'streamtrack-details', alt: 'StreamTrack title details and streaming availability screen', caption: 'Title details and streaming availability.' },
      { file: 'streamtrack-library', alt: 'StreamTrack personal watchlist library', caption: 'Personal watchlist library.' },
    ],
    credit: 'The original classroom frontend was created with Joseph Slade and Truc Lam Ho. I developed the current app, API, and Lambda function.',
  },
  {
    slug: 'shelf', name: 'Shelf', category: 'Applications', kind: 'WEB APP · LIBRARY CATALOGS',
    headline: 'Library book search and availability alerts',
    description: 'Find physical library books, save reading lists, and get email alerts when a copy is available.',
    tags: ['React', 'TypeScript', 'Convex', 'AWS SES'], repository: 'https://github.com/Albro3459/Shelf',
    destination: { label: 'Open Shelf', url: 'https://shelf.gocloudlaunch.com' },
    intro: 'Built a React application and Convex backend for finding physical books across East Baton Rouge Parish Library branches. Users can search the catalog, save books to private lists, and subscribe to availability alerts for selected libraries.',
    role: 'Full-stack development, catalog integration & notifications',
    highlights: [
      { title: 'Catalog integration', description: 'Built a reusable TypeScript catalog client shared by the app backend and CLI. It handles anonymous sessions, XML responses, physical-book filtering, and availability across library branches.' },
      { title: 'Private reading lists', description: 'Google sign-in and Convex persist personal book lists across sessions. Backend functions enforce ownership when users create lists or save and remove books.' },
      { title: 'Availability notifications', description: 'Scheduled checks monitor selected branches during daytime hours. AWS SES sends email when books become available, with notification state preventing repeated alerts for unchanged availability.' },
    ],
    images: [
      { file: 'shelf-web', alt: 'Shelf search results showing physical books and library branch availability', caption: 'Search library books and check availability across branches.' },
      { file: 'shelf-mobile', alt: 'Shelf on mobile showing a book and availability at library branches', caption: 'Book details and library availability on mobile.' },
    ],
  },
  {
    slug: 'ai-developer-tools', name: 'AI & Developer Tools', category: 'Developer tools', kind: 'CLI TOOLS · AGENT INTEGRATIONS',
    headline: 'Tools for coding-agent workflows',
    description: 'Tools for coding remotely, sharing persistent Chrome sessions with AI assistants, and managing agent profiles and chat history.',
    tags: ['Node.js', 'Chrome CDP', 'MCP', 'CLI'],
    intro: 'I built tools for AI-assisted development, including CodeWarp’s browser terminal integration, remote coding-agent access, persistent browser sessions, separate provider profiles, and conversation retrieval. I also maintain a VS Code debugger extension fork.',
    role: 'Browser integration, CLI development & open-source maintenance',
    highlights: [],
    tools: developerTools,
    images: [],
    credit: 'CodeLaunch integrates existing products, including T3 Code. VS Code Debugger MCP is a maintained fork. The linked repositories credit their upstream projects.',
  },
  {
    slug: 'clipboard-history', name: 'ClipboardHistory', category: 'Applications', kind: 'MACOS · PRODUCTIVITY',
    headline: 'Native macOS clipboard manager',
    description: 'Native macOS clipboard history for text, images, and files, with OCR search and configurable shortcuts.',
    tags: ['Swift', 'macOS', 'Keyboard shortcuts'], repository: 'https://github.com/Albro3459/ClipboardHistory',
    destination: { label: 'Watch the demo', url: 'https://youtu.be/p2S1_Rhee5o' },
    intro: 'Built a native Swift clipboard history manager for macOS, inspired by Windows clipboard history. It stores text, images, files, and folders, with keyboard navigation, OCR search, and plain-text paste.',
    role: 'Native macOS app development',
    highlights: [
      { title: 'Keyboard shortcuts', description: 'Configurable shortcuts open clipboard history and access previously copied content.' },
      { title: 'Multiple formats and search', description: 'Clipboard history holds text, images, files, folders, and grouped items. Search finds text and filenames, including text recognized within images.' },
      { title: 'Plain-text paste', description: 'A configurable universal paste action removes formatting from copied content.' },
    ],
    images: [
      { file: 'clipboard-window', alt: 'ClipboardHistory window displaying saved clipboard items', caption: 'Saved clipboard items in the native macOS app.' },
      { file: 'clipboard-search', alt: 'ClipboardHistory showing a search across saved files and folders', caption: 'Search across saved clipboard content.' },
    ],
  },
  {
    slug: 'the-catch', name: 'The Catch', category: 'Applications', kind: 'MOBILE APP · TEAM PROJECT',
    headline: 'Dating app, tied for first place in class',
    description: 'React Native dating app with real-time messaging. Tied for first place in Software Systems Development.',
    tags: ['React Native', 'TypeScript', 'Expo', 'Firebase'], repository: 'https://github.com/Albro3459/the_catch',
    intro: 'Co-developed The Catch, a dating app built with React Native, TypeScript, Expo, and Firebase. Our team tied for first place in the Software Systems Development class.',
    role: 'Team-based application development',
    highlights: [
      { title: 'Mobile application', description: 'The team built a dating app with registration and real-time messaging in React Native and TypeScript.' },
      { title: 'Firebase integration', description: 'Firebase provides authentication, storage, and real-time data for the application.' },
      { title: 'Class recognition', description: 'The project tied for first place in Software Systems Development.' },
    ],
    images: [
      { file: 'catch-home', alt: 'The Catch dating app landing screen', caption: 'The Catch landing screen.' },
      { file: 'catch-chat', alt: 'The Catch real-time messaging screen', caption: 'Real-time messaging in the app.' },
      { file: 'catch-registration', alt: 'The Catch account registration screen', caption: 'Account registration.' },
    ],
    credit: 'Created with GitHub collaborators markstubbs04, MParkerP, rferrell03, and Myles82. The public repository is a copy of the private team project, so the original commit history is unavailable.',
  },
  {
    slug: 'codewarp', name: 'CodeWarp', category: 'Developer tools', kind: 'DEVELOPER TOOLS · REMOTE WORKFLOWS',
    isFeatured: false,
    headline: 'Persistent Warp terminals and SSH file editing in T3 Code',
    description: 'A browser-tested T3 Code fork with persistent Warp terminals, SSH file editing, and a lighter WebAssembly build.',
    tags: ['Rust', 'WebAssembly', 'TypeScript', 'SSH'], repository: 'https://github.com/Albro3459/CodeWarp',
    intro: 'Integrated Warp’s WebAssembly terminal into T3 Code using PanelWarp. I built and tested the browser integration for remote development, with a file panel and terminals that stay with each coding thread.',
    role: 'Browser integration, terminal performance & remote file editing',
    highlights: [
      { title: 'Terminals that survive refresh', description: 'One Warp runtime per browser tab serves separate terminal tabs and split panes for each thread. The terminal host keeps shells running when the page refreshes.' },
      { title: 'File editing over SSH', description: 'Browse directories, preview files, and edit them over an active SSH session opened in Warp.' },
      { title: 'WebAssembly performance', description: 'In Chrome benchmarks of the standalone Warp host, my changes reduced the Wasm binary from 106 MB to 50 MB and cut Wasm memory from 211 MB to 54 MB with 20 idle terminal tabs.', link: { label: 'Benchmark results', url: 'https://github.com/Albro3459/CodeWarp/blob/main/docs/measurements.md#after-the-fixes' } },
    ],
    images: [
      { file: 'codewarp-desktop', alt: 'CodeWarp in dark mode with Nightly artwork, a draft thread, and two stacked Warp terminal panes', caption: 'A demo thread with Warp tabs and split terminal panes.', width: 1600, height: 1000 },
    ],
    credit: 'Built on T3 Code, Warp, and PanelWarp.',
  },
  {
    slug: 'codelaunch', name: 'CodeLaunch', category: 'Developer tools', kind: 'DEVELOPER TOOLS · REMOTE WORKFLOWS',
    isFeatured: false,
    headline: 'Remote coding-agent setup automation',
    description: 'Setup scripts for remote access to T3 Code or CodeWarp, with optional Cloudflare Tunnel and Access integration.',
    tags: ['Shell', 'T3 Code', 'Cloudflare'], repository: 'https://github.com/Albro3459/CodeLaunch',
    intro: 'Created setup scripts and documentation for remote access to coding agents. The default T3 Code setup uses T3 Connect. The self-hosted setup can serve T3 Code or CodeWarp over a private network or through Cloudflare.',
    role: 'Workflow design, setup automation & documentation',
    highlights: [
      { title: 'Setup automation', description: 'The default path uses T3 Connect. Setup tooling and documentation bring the configuration into a repeatable workflow.' },
      { title: 'Cloudflare integration', description: 'Cloudflare Tunnel and Cloudflare Access provide an opt-in HTTPS route. Other opt-in modes integrate CLIProxyAPI and Codex with Claude Code.' },
      { title: 'Desktop and mobile access', description: 'The public project includes desktop and phone examples of accessing the configured coding environment while away from the host.' },
    ],
    images: [
      { file: 'codelaunch-desktop', alt: 'T3 Code accessed through CodeLaunch in a desktop browser', caption: 'T3 Code accessed through CodeLaunch on desktop.' },
      { file: 'codelaunch-mobile', alt: 'T3 Code accessed through CodeLaunch on a phone', caption: 'The same T3 Code environment on a phone.' },
    ], credit: 'CodeLaunch configures and integrates existing tools, including T3 Code. Those upstream products belong to their respective creators.',
  },
  {
    slug: 'br0wser', name: 'br0wser', category: 'Developer tools', kind: 'CLI · PERSISTENT BROWSER SESSIONS',
    isFeatured: false,
    headline: 'Persistent Chrome sessions for coding agents',
    description: 'JavaScript CLI for launching and reusing Chrome sessions through the DevTools Protocol.',
    tags: ['JavaScript', 'Chrome CDP', 'CLI'], repository: 'https://github.com/Albro3459/br0wser',
    destination: { label: 'View npm package', url: 'https://www.npmjs.com/package/@albro3459/br0wser' },
    intro: 'Built a JavaScript CLI for launching, reconnecting to, and reusing Chrome or Chromium sessions through the Chrome DevTools Protocol. Browser state persists between commands.',
    role: 'CLI development & agent skill integration',
    highlights: [
      { title: 'Persistent sessions', description: 'Commands connect through the Chrome DevTools Protocol and detach after each operation. The browser retains tabs, cookies, and signed-in state.' },
      { title: 'Agent skill integration', description: 'Bundled Claude and Codex skills document how agents can open pages, inspect state, interact, and return to a running browser.' },
      { title: 'Command-line interface', description: 'A command-line interface exposes browser operations without requiring every task to manage a new browser lifecycle.' },
    ], images: [],
  },
  {
    slug: 't3-thread', name: 't3-thread', category: 'Developer tools', kind: 'CLI · CONVERSATION RETRIEVAL',
    isFeatured: false,
    headline: 'Read-only T3 Code conversation retrieval',
    description: 'A read-only CLI for finding and retrieving persisted T3 Code conversations.',
    tags: ['Node.js', 'SQLite', 'JSON / JSONL'], repository: 'https://github.com/Albro3459/t3-thread',
    destination: { label: 'View npm package', url: 'https://www.npmjs.com/package/@albro3459/t3-thread' },
    intro: 'Built a Node.js CLI and ESM API for reading locally stored T3 Code conversations from SQLite. Supports title search, selected-turn retrieval, and structured JSON or JSONL output.',
    role: 'CLI, local data access & structured output',
    highlights: [
      { title: 'Search and retrieval', description: 'Search by title or retrieve an exact thread, then select bounded turns rather than pulling in an entire conversation.' },
      { title: 'Structured output', description: 'Versioned JSON and JSONL schemas make the results usable by agents and scripts. An ESM API supports programmatic access.' },
      { title: 'Read-only data access', description: 'Local SQLite access supports conversation retrieval, live change output, and participant inspection without editing stored threads.' },
    ], images: [],
  },
];

export const featuredProjects = projects.filter(project => project.isFeatured !== false);
