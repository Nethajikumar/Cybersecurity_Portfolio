export const projects = [
  // Cybersecurity Projects (Blueprint Section 6.4)
  {
    slug: "soc-detection-investigation-lab",
    title: "SOC Detection & Investigation Lab",
    category: "Cybersecurity",
    subtitle: "SIEM · SPL · Detection Engineering",
    status: "In Progress",
    featured: true,
    environmentNotice: "Simulated Home Lab · Public & Synthetic Datasets Only",
    shortDescription:
      "A hands-on lab for collecting Windows and Sysmon security logs, identifying suspicious authentication activity, and developing SPL detection searches.",
    techStack: ["Splunk", "SPL", "Windows Event Logs", "Sysmon"],
    githubUrl: "",
    liveDemoUrl: "",
    visualType: "siem",
    problemStatement:
      "Security teams receive high volumes of Windows authentication and process telemetry. Without structured log ingestion and correlation rules, brute-force attempts or unusual logon patterns can be overlooked.",
    objective:
      "Build a controlled local SIEM lab to ingest Windows Security and Sysmon logs into Splunk, investigate simulated failed/successful logon patterns, and document repeatable SPL detection queries.",
    labEnvironment:
      "Local virtualized Windows workstation forwarding Security and Sysmon event logs to a standalone Splunk Enterprise developer/trial instance in an isolated lab network.",
    architectureWorkflow: [
      "Generate controlled authentication and process test events on an isolated lab VM.",
      "Collect Windows Security (4624, 4625, 4720) and Sysmon (Event ID 1) logs via Splunk Universal Forwarder.",
      "Normalize key fields (src_ip, user, EventCode, LogonType) and build SPL correlation searches.",
      "Visualize repeated failed logons followed by successful authentication in a triage dashboard.",
    ],
    implementationSteps: [
      "Installed Splunk and configured an isolated lab index for Windows telemetry.",
      "Enabled Sysmon with a baseline community configuration to capture process creation context.",
      "Created SPL queries filtering Event ID 4625 bursts by source IP and target account.",
      "Structured investigation notes mirroring L1 SOC triage and escalation handoff checklists.",
    ],
    previewCaption:
      "Simulated SPL triage query & authentication event summary (RFC 5737 documentation IPs)",
    previewCode: `index=lab_win_sec EventCode IN (4624, 4625)
| stats count(eval(EventCode=4625)) as failed_logons,
        count(eval(EventCode=4624)) as success_logons
  by src_ip, TargetUserName
| where failed_logons >= 5`,
    results: [
      "Successfully separated simulated brute-force bursts from baseline single mistyped password events.",
      "Created reusable SPL snippets and a structured triage checklist for authentication alerts.",
    ],
    limitations: [
      "Tested strictly on simulated single-host lab telemetry rather than live enterprise traffic.",
      "Thresholds require baseline tuning per environment to minimize false positives.",
    ],
    whatILearned: [
      "How Logon Type values (e.g., Type 2 vs Type 3 vs Type 10) change authentication investigation context.",
      "Writing cleaner SPL aggregations using stats and eval to reduce alert noise.",
    ],
  },
  {
    slug: "phishing-email-investigation",
    title: "Phishing Email Investigation",
    category: "Cybersecurity",
    subtitle: "Email Analysis · IOC Research · Triage",
    status: "In Progress",
    featured: false,
    environmentNotice: "Simulated Phishing Samples · Defanged Artifacts Only",
    shortDescription:
      "Structured workflow for inspecting email headers, authentication checks (SPF, DKIM, DMARC), and defanged URL/attachment IOCs.",
    techStack: [
      "Email Headers",
      "SPF / DKIM / DMARC",
      "OSINT IOC Lookup",
      "Documentation",
    ],
    githubUrl: "",
    liveDemoUrl: "",
    visualType: "phishing",
    problemStatement:
      "Phishing remains one of the most frequent entry points for credential theft and malware delivery, requiring consistent L1 triage to distinguish spoofed lures from legitimate mail.",
    objective:
      "Develop a repeatable header analysis and IOC validation workflow using safely defanged sample emails and public threat-intelligence lookup practices.",
    labEnvironment:
      "Offline text/EML inspection environment with defanged URLs (hxxps://) and public DNS/WHOIS/reputation lookup tools.",
    architectureWorkflow: [
      "Extract Received headers, Return-Path, Reply-To, and Authentication-Results.",
      "Verify SPF, DKIM, and DMARC alignment and compare display name against sender domain.",
      "Defang extracted URLs and hashes before checking public reputation feeds.",
      "Document verdict (Phishing / Spam / Benign) and recommended containment actions.",
    ],
    implementationSteps: [
      "Built a standardized triage template capturing sender IP, routing hops, and authentication status.",
      "Practiced identifying lookalike domains and mismatched Reply-To headers on public training samples.",
      "Documented safe artifact handling rules (never clicking live links or detonating unknown attachments on host).",
    ],
    previewCaption:
      "Sample defanged header triage checklist (simulated training sample)",
    previewCode: `Return-Path: <bounce@mail-verify[.]example>
From: "IT Support" <support@corp-portal[.]example>
Authentication-Results: spf=fail; dkim=none; dmarc=fail
Extracted URL (defanged): hxxps://login-verify[.]example/session
Verdict: Escalate — Spoofed sender & failed DMARC alignment`,
    results: [
      "Established a clear, reproducible L1 phishing investigation checklist ready for SOC reporting.",
    ],
    limitations: [
      "Analysis uses static training samples without live mail-gateway quarantine integration.",
    ],
    whatILearned: [
      "Reading Received headers bottom-to-top to identify the originating relay.",
      "Why Reply-To mismatches and DMARC alignment failures are strong triage signals.",
    ],
  },
  {
    slug: "network-traffic-analysis",
    title: "Network Traffic Analysis",
    category: "Cybersecurity",
    subtitle: "Wireshark · Protocols · Packet Inspection",
    status: "Planned",
    featured: false,
    environmentNotice: "Authorized Lab Captures & Public PCAP Exercises",
    shortDescription:
      "Packet-level investigation exercises using Wireshark to inspect DNS queries, TCP three-way handshakes, HTTP flows, and anomalous beaconing.",
    techStack: ["Wireshark", "TCP/IP", "DNS", "HTTP", "Display Filters"],
    githubUrl: "",
    liveDemoUrl: "",
    visualType: "network",
    problemStatement:
      "Endpoint and SIEM alerts often point to network destinations; understanding raw packet flows helps verify whether suspicious connections actually completed or transferred data.",
    objective:
      "Practice isolating streams, inspecting DNS resolution patterns, and spotting unusual port or protocol behavior in authorized PCAP datasets.",
    labEnvironment:
      "Wireshark on a local analysis workstation using authorized lab captures and publicly available security training PCAPs.",
    architectureWorkflow: [
      "Apply protocol hierarchy and conversation statistics to summarize traffic.",
      "Filter DNS queries (dns.qry.name) and HTTP requests to spot unusual domains or user agents.",
      "Follow TCP streams to verify handshake completion and payload exchange.",
    ],
    implementationSteps: [
      "Cataloged high-value Wireshark display filters for DNS, SYN scans, and HTTP POST activity.",
      "Documented TCP handshake anomalies (SYN without SYN-ACK/ACK, RST floods) in lab captures.",
    ],
    previewCaption: "Core Wireshark display filters used during packet triage",
    previewCode: `dns.flags.response == 0 && dns.qry.name contains "example"
tcp.flags.syn == 1 && tcp.flags.ack == 0
http.request.method == "POST"`,
    results: [
      "Reference sheet of Wireshark filters and protocol triage steps documented for lab exercises.",
    ],
    limitations: [
      "Encrypted TLS payloads limit visibility to metadata (SNI, certificates, flow timing) without decryption keys.",
    ],
    whatILearned: [
      "Distinguishing failed connection attempts from established sessions via TCP flags.",
      "How DNS query volume and NXDOMAIN responses can signal misconfiguration or suspicious lookups.",
    ],
  },
  {
    slug: "mitre-attack-detection-mapping",
    title: "MITRE ATT&CK Detection Mapping",
    category: "Cybersecurity",
    subtitle: "Detection Engineering · Threat Mapping",
    status: "Planned",
    featured: false,
    environmentNotice: "Framework Research & Lab Telemetry Mapping",
    shortDescription:
      "Mapping common initial access, credential access, and persistence techniques to required log sources, Event IDs, and mitigation controls.",
    techStack: ["MITRE ATT&CK", "Windows Logs", "Sysmon", "Detection Logic"],
    githubUrl: "",
    liveDemoUrl: "",
    visualType: "mitre",
    problemStatement:
      "Alerts without attacker-behavior context make it harder to see coverage gaps across endpoint and network telemetry.",
    objective:
      "Map foundational ATT&CK techniques (such as Brute Force T1110 and Valid Accounts T1078) to observable Windows/EDR data sources and defensive notes.",
    labEnvironment:
      "MITRE ATT&CK knowledge base paired with local Splunk and Windows Event Log documentation.",
    architectureWorkflow: [
      "Select high-frequency SOC techniques across Initial Access, Execution, Persistence, and Credential Access.",
      "Identify required telemetry sources (Security Log, Sysmon, EDR process telemetry).",
      "Document detection hypotheses, false-positive scenarios, and mitigation references.",
    ],
    implementationSteps: [
      "Built a structured technique-to-log-source matrix starting with T1110, T1078, T1059, and T1053.",
      "Cross-referenced each technique with expected Windows Event IDs and triage questions.",
    ],
    previewCaption: "Sample ATT&CK to telemetry mapping reference",
    previewCode: `T1110 (Brute Force)      -> Win Security 4625 / 4624
T1059 (Command Interpreter)-> Sysmon Event ID 1 / Win 4688
T1053 (Scheduled Task)   -> Win Security 4698 / Sysmon 1`,
    results: [
      "Initial detection mapping notes established for core Windows-focused SOC techniques.",
    ],
    limitations: [
      "Currently focused on foundational Windows/endpoint techniques; cloud mappings will follow.",
    ],
    whatILearned: [
      "How mapping detections to ATT&CK clarifies which log sources are actually required before writing rules.",
    ],
  },

  // Development Projects (Blueprint Section 6.3)
  {
    slug: "smart-weather-dashboard",
    title: "Smart Weather Dashboard",
    category: "Development",
    subtitle: "React · API Integration · Data Visualization",
    status: "Completed",
    featured: true,
    environmentNotice: "Frontend Web Application",
    shortDescription:
      "Responsive weather monitoring dashboard displaying real-time conditions, multi-day forecasts, and location search with clean UI feedback states.",
    techStack: ["React", "JavaScript", "Tailwind CSS", "REST API"],
    githubUrl: "https://github.com/Nethajikumar/smart-weather-dashboard",
    liveDemoUrl: "https://smart-weather-dashboard-lovat.vercel.app/",
    liveLabel: "Live Demo",
    visualType: "dev-weather",
    problemStatement:
      "Weather tools are often cluttered with ads and slow to scan when checking quick regional forecasts across devices.",
    objective:
      "Create a fast, dark-friendly responsive dashboard that fetches live weather metrics and handles loading and invalid-city errors cleanly.",
    labEnvironment:
      "Vite + React local development environment consuming public weather REST endpoints.",
    architectureWorkflow: [
      "User submits city query or selects saved quick location.",
      "Fetch current conditions and forecast payload with async error handling.",
      "Render temperature, humidity, wind metrics, and forecast cards.",
    ],
    implementationSteps: [
      "Structured reusable forecast and metric card components.",
      "Added explicit loading skeletons and user-friendly error banners for failed API calls.",
    ],
    previewCaption:
      "Component flow: Search Input -> Async Fetch -> Forecast State",
    previewCode: `const fetchWeather = async (city) => {
  setStatus('loading');
  // Validate response and update forecast cards cleanly
};`,
    results: [
      "Delivered a responsive weather interface adaptable to mobile and desktop screens.",
    ],
    limitations: [
      "Relies on third-party public API rate limits; API keys must remain in environment variables.",
    ],
    whatILearned: [
      "Managing asynchronous loading, empty, and error states gracefully in React.",
    ],
  },
  {
    slug: "make-deal",
    title: "Make-Deal",
    category: "Development",
    subtitle: "Web Application · E-Commerce Workflow",
    status: "Completed",
    featured: false,
    environmentNotice: "Software Development Project",
    shortDescription:
      "Interactive marketplace and deal-management web application featuring product browsing, category filtering, and clean state transitions.",
    techStack: ["React", "JavaScript", "CSS", "Node.js"],
    githubUrl: "https://github.com/Nethajikumar/make-deal",
    liveDemoUrl: "https://make-deal.vercel.app/",
    liveLabel: "View Project",
    visualType: "dev-app",
    problemStatement:
      "Small sellers and buyers need a straightforward interface to list items, filter deals, and track inquiry status without bloated workflows.",
    objective:
      "Build a modular frontend and listing workflow focused on quick browsing, filtering, and responsive cards.",
    labEnvironment:
      "Local web development setup using React component architecture.",
    architectureWorkflow: [
      "Catalog listings stored in structured data/API layer.",
      "Client-side filtering and detail views allow rapid inspection.",
    ],
    implementationSteps: [
      "Built reusable product cards, category filters, and detail modals.",
      "Implemented form validation for listing creation and user inquiries.",
    ],
    previewCaption: "Catalog filter & listing state management",
    previewCode: `const filteredDeals = deals.filter(
  (item) => activeCategory === 'All' || item.category === activeCategory
);`,
    results: [
      "Clean listing interface demonstrating structured state management and UI modularity.",
    ],
    limitations: [
      "Demo deployment uses sample catalog data rather than live payment processing.",
    ],
    whatILearned: [
      "Designing consistent card layouts and predictable client-side filtering.",
    ],
  },
  {
    slug: "prepdash",
    title: "PrepDash",
    category: "Development",
    subtitle: "Productivity Dashboard · Study Tracker",
    status: "Completed",
    featured: true,
    environmentNotice: "Software Development Project",
    shortDescription:
      "A personal preparation and interview-readiness dashboard built to organize topics, daily study goals, and progress milestones.",
    techStack: ["React", "Tailwind CSS", "JavaScript", "LocalStorage"],
    githubUrl: "https://github.com/Nethajikumar/Interview-Prep",
    liveDemoUrl: "https://interview-prep-ten-nu.vercel.app/",
    liveLabel: "Live Demo",
    visualType: "dev-dash",
    problemStatement:
      "Preparing across multiple technical topics simultaneously makes it hard to track what has been practiced versus what needs review.",
    objective:
      "Create a focused dashboard to categorize study modules, log completed exercises, and visualize topic coverage cleanly.",
    labEnvironment: "React frontend application with client-side persistence.",
    architectureWorkflow: [
      "Organize study domains into structured module lists.",
      "Persist checklist completion and study notes in browser storage.",
    ],
    implementationSteps: [
      "Created modular topic cards with status toggles and quick filtering.",
      "Added persistent state syncing so study progress survives page reloads.",
    ],
    previewCaption: "Module persistence pattern in PrepDash",
    previewCode: `useEffect(() => {
  localStorage.setItem('prepdash_topics', JSON.stringify(topics));
}, [topics]);`,
    results: [
      "Lightweight, distraction-free study tracker usable across desktop and mobile.",
    ],
    limitations: [
      "LocalStorage persistence is browser-specific without cloud account sync.",
    ],
    whatILearned: [
      "Structuring dashboard state cleanly and avoiding unnecessary re-renders.",
    ],
  },
  {
    slug: "system-design-simulator",
    title: "System Design Simulator",
    category: "Development",
    subtitle: "Interactive Architecture · Learning Tool",
    status: "In Progress",
    featured: false,
    environmentNotice: "Software Development Project",
    shortDescription:
      "Interactive educational tool illustrating core distributed-system building blocks like load balancers, caches, queues, and databases.",
    techStack: ["React", "JavaScript", "SVG / Canvas", "Tailwind CSS"],
    githubUrl: "",
    liveDemoUrl: "",
    liveLabel: "Live Demo",
    visualType: "dev-sim",
    problemStatement:
      "Static architecture diagrams rarely show how traffic flows or where bottlenecks appear when components scale or fail.",
    objective:
      "Provide a visual sandbox where learners can inspect common architecture patterns and request flow concepts.",
    labEnvironment: "Browser-based interactive React application.",
    architectureWorkflow: [
      "Select architecture preset or toggle components (Cache, Load Balancer, DB).",
      "Inspect simulated request latency and failure-mode explanations.",
    ],
    implementationSteps: [
      "Designed component nodes and directional flow indicators.",
      "Documented trade-offs for caching, replication, and asynchronous queues.",
    ],
    previewCaption: "Architecture node configuration model",
    previewCode: `const nodes = ['Client', 'LoadBalancer', 'AppServer', 'Cache', 'Database'];`,
    results: [
      "Visualized core backend architecture concepts in an approachable interactive UI.",
    ],
    limitations: [
      "Conceptual educational simulation rather than real network load benchmarking.",
    ],
    whatILearned: [
      "Translating abstract backend infrastructure concepts into clear visual states.",
    ],
  },
  {
    slug: "service-booking-application",
    title: "Service Booking Application",
    category: "Development",
    subtitle: "Full-Stack Workflow · Scheduling",
    status: "Completed",
    featured: false,
    environmentNotice: "Software Development Project",
    shortDescription:
      "Appointment and service booking platform with service selection, slot scheduling, form validation, and booking status summaries.",
    techStack: ["React", "JavaScript", "REST API", "CSS"],
    githubUrl: "",
    liveDemoUrl: "",
    liveLabel: "View Project",
    visualType: "dev-app",
    problemStatement:
      "Manual appointment scheduling via messages leads to double-bookings and missing customer details.",
    objective:
      "Build an intuitive booking flow with time-slot selection, input validation, and clear confirmation feedback.",
    labEnvironment: "Web application development environment.",
    architectureWorkflow: [
      "Select service category and available date/time slot.",
      "Validate contact details and submit booking confirmation.",
    ],
    implementationSteps: [
      "Implemented multi-step booking state with validation guards.",
      "Built responsive summary cards for confirmed service requests.",
    ],
    previewCaption: "Booking slot validation check",
    previewCode: `if (!form.serviceId || !form.slot) {
  return setError('Please select a service and time slot.');
}`,
    results: [
      "Streamlined scheduling experience reducing invalid form submissions.",
    ],
    limitations: [
      "Requires backend/database integration for live multi-user concurrency locking.",
    ],
    whatILearned: [
      "Handling multi-step form validation and accessible error messaging.",
    ],
  },
  {
    slug: "vijayan-groups-website",
    title: "Vijayan Groups Website",
    category: "Development",
    subtitle: "Business Website · Responsive UI",
    status: "Completed",
    featured: false,
    environmentNotice: "Web Development Project",
    shortDescription:
      "Responsive corporate showcase website presenting company services, project highlights, and structured contact pathways.",
    techStack: ["HTML", "CSS", "JavaScript", "React"],
    githubUrl: "",
    liveDemoUrl: "",
    liveLabel: "Visit Website",
    visualType: "dev-web",
    problemStatement:
      "Businesses need a fast, mobile-friendly web presence so prospective clients can review services and initiate inquiries easily.",
    objective:
      "Design and build a clean multi-section business site prioritizing readability, mobile navigation, and clear calls to action.",
    labEnvironment: "Frontend web build setup.",
    architectureWorkflow: [
      "Hero overview -> Service divisions -> Company highlights -> Contact section.",
    ],
    implementationSteps: [
      "Implemented mobile-first grid layouts and responsive navigation.",
      "Structured semantic headings and metadata for search indexing.",
    ],
    previewCaption: "Responsive section structure",
    previewCode: `<main>
  <Hero /> <ServicesGrid /> <CompanyOverview /> <ContactSection />
</main>`,
    results: [
      "Clean, fast-loading business showcase adaptable across phone, tablet, and desktop.",
    ],
    limitations: [
      "Static content updates require source edits unless paired with a headless CMS.",
    ],
    whatILearned: [
      "Translating business requirements into clean information hierarchy and mobile layouts.",
    ],
  },
  {
    slug: "plant-disease-classification",
    title: "Plant Disease Classification",
    category: "Development",
    subtitle: "Python · Machine Learning · Image Classification",
    status: "Completed",
    featured: false,
    environmentNotice: "Academic / Public Dataset Project",
    shortDescription:
      "Image classification workflow built with Python to identify plant leaf diseases from public agricultural image datasets.",
    techStack: [
      "Python",
      "Machine Learning",
      "Image Processing",
      "Classification",
    ],
    githubUrl: "",
    liveDemoUrl: "",
    liveLabel: "Academic Project",
    visualType: "dev-ml",
    problemStatement:
      "Early visual identification of crop leaf infections is challenging at scale without automated image screening.",
    objective:
      "Train and evaluate an image classification pipeline on labeled public leaf datasets to distinguish healthy and diseased samples.",
    labEnvironment:
      "Python development environment using public benchmark leaf imagery.",
    architectureWorkflow: [
      "Preprocess and normalize labeled leaf image dataset.",
      "Train classification model and evaluate accuracy on held-out validation splits.",
    ],
    implementationSteps: [
      "Prepared training/validation splits and image resizing pipelines.",
      "Evaluated model predictions across multiple disease classes.",
    ],
    previewCaption: "Dataset preprocessing & classification pipeline",
    previewCode: `# Resize and normalize leaf images before inference
image_tensor = preprocess_leaf_image(input_path, target_size=(224, 224))
prediction = model.predict(image_tensor)`,
    results: [
      "Demonstrated end-to-end data preparation, model evaluation, and prediction output.",
    ],
    limitations: [
      "Trained on controlled public dataset backgrounds; field lighting variations reduce accuracy.",
    ],
    whatILearned: [
      "Handling dataset preprocessing, validation splits, and avoiding overfitting.",
    ],
  },
  {
    slug: "spotify-clone",
    title: "Spotify Clone",
    category: "Development",
    subtitle: "HTML · CSS · JavaScript · UI Simulation",
    status: "Completed",
    featured: false,
    environmentNotice: "Frontend Web Application",
    shortDescription:
      "A deep dive into complex UI components and state management, recreating the sophisticated layout and user experience of the world's leading music streaming platform.",
    techStack: ["HTML", "CSS", "JavaScript", "Font Awesome"],
    githubUrl: "",
    liveDemoUrl: "https://nethajikumar.github.io/spotify-clone/",
    liveLabel: "Live Demo",
    visualType: "dev-app",
    problemStatement:
      "Music streaming interfaces combine multi-panel navigation, dense playlist cards, and persistent media bar controls, making responsive alignment across desktop, tablet, and mobile viewports challenging.",
    objective:
      "Recreate a modern Spotify-style UI with dynamic playlist rendering, sidebar navigation, responsive album art grids, and smooth JavaScript-driven playback UI interactions.",
    labEnvironment:
      "Static HTML, CSS, JavaScript, and Font Awesome deployed via GitHub Pages.",
    architectureWorkflow: [
      "Render playlist cards and track rows dynamically from structured JavaScript data.",
      "Bind sidebar navigation and responsive layout breakpoints for mobile, tablet, and desktop.",
      "Drive play/pause song preview animations, progress bar updates, and volume control states in the player bar.",
    ],
    implementationSteps: [
      "Built the sidebar navigation system, main content feed, and persistent bottom player bar.",
      "Implemented dynamic playlist rendering and responsive album art displays.",
      "Added smooth CSS/JavaScript transitions and interactive play/pause preview animations alongside simulated volume and playback controls.",
    ],
    previewCaption: "Dynamic playlist rendering & player state simulation",
    previewCode: `// Toggle play/pause preview animation in the player bar
playButton.addEventListener('click', () => {
  isPlaying = !isPlaying;
  updatePlaybackUI(isPlaying);
});`,
    results: [
      "Delivered a responsive Spotify-style interface hosted on GitHub Pages across mobile, tablet, and desktop screens.",
    ],
    limitations: [
      "Playback, progress, and volume controls are front-end UI simulations without live audio streaming.",
    ],
    whatILearned: [
      "Structuring multi-region responsive layouts with CSS Flexbox/Grid and synchronizing UI state across components with vanilla JavaScript.",
    ],
  },
  {
    slug: "basic-todo-application",
    title: "Basic Todo Application",
    category: "Development",
    subtitle: "HTML · CSS · JavaScript · LocalStorage",
    status: "Completed",
    featured: false,
    environmentNotice: "Frontend Web Application",
    shortDescription:
      "Engineered for speed and simplicity, this Todo application utilizes DOM manipulation and localStorage persistence to provide a seamless productivity experience.",
    techStack: ["HTML", "CSS", "JavaScript", "LocalStorage"],
    githubUrl: "",
    liveDemoUrl: "https://nethajikumar.github.io/todo-app/",
    liveLabel: "View Project",
    visualType: "dev-app",
    problemStatement:
      "Lightweight daily task tracking often suffers from slow page loads or loses tasks on refresh when no persistence layer is present.",
    objective:
      "Build a fast, zero-dependency task manager using vanilla DOM manipulation and browser localStorage with drag-and-drop reordering, search filtering, and theme syncing.",
    labEnvironment:
      "Browser-based HTML, CSS, and vanilla JavaScript environment.",
    architectureWorkflow: [
      "Read and serialize task items and order state in browser localStorage.",
      "Filter visible tasks instantaneously on search input and filter selection.",
      "Handle drag-and-drop events to reorder task priority and sync light/dark theme preferences.",
    ],
    implementationSteps: [
      "Implemented CRUD task operations using modular DOM manipulation and localStorage persistence.",
      "Added drag-and-drop task prioritization, instant search/filtering, and automatic light/dark mode syncing.",
    ],
    previewCaption: "LocalStorage task persistence pattern",
    previewCode: `const saveTasks = (tasks) => {
  localStorage.setItem('todo_tasks', JSON.stringify(tasks));
};`,
    results: [
      "Completed foundational productivity app persisting task order, filters, and theme preferences cleanly across sessions.",
    ],
    limitations: [
      "Data is stored locally per browser via localStorage without remote cloud synchronization.",
    ],
    whatILearned: [
      "Managing DOM state, drag-and-drop events, and persistent client-side storage cleanly in vanilla JavaScript.",
    ],
  },
];
