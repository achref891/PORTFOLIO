import { Project, InternshipCaseStudy, Certification, SecurityWriteup, SkillCategory, TimelineEvent } from '../types';

export const PERSONAL_INFO = {
  name: "Achref Saidani",
  handle: "achref.sec",
  title: "Cybersecurity Engineering Student",
  focusAreas: [
    "Penetration Testing & Web Security",
    "SOC & Detection Engineering",
    "Host Hardening & WAF Configuration",
    "Security Automation & Scripting"
  ],
  location: "Tunis, Tunisia",
  phone: "+216 232 081 88",
  education: "TEK-UP University of Digital Sciences",
  degree: "Engineering Degree in Computer Science — Cybersecurity (Expected 2028)",
  undergrad: "Bachelor's Degree in Telecommunications, Faculty of Sciences of Bizerte (2022–2025)",
  internship: "Centre National de l'Informatique (CNI)",
  email: "SAIDANI.Achref@tek-up.de",
  cvFile: "./Achref_Saidani_CV.pdf",
  github: "https://github.com/achref891",
  linkedin: "https://www.linkedin.com/in/saidani-achref/",
  shortBio: "Cybersecurity engineering student at TEK-UP focused on offensive security, web application penetration testing, and detection engineering. Experienced in building detection homelabs, Linux server hardening, and evaluating layered WAF defenses in controlled environments.",
  fullBio: "I am a cybersecurity engineering student at TEK-UP University with foundational training in telecommunications from the Faculty of Sciences of Bizerte. My practical focus bridges offensive analysis and defensive engineering: assessing web application attack surfaces, hardening Linux infrastructure, and configuring detection rules with SIEM tooling. During my internship at Centre National de l'Informatique (CNI), I designed and evaluated a layered web security setup in a controlled testing environment using BunkerWeb, ModSecurity, and OWASP CRS. I am seeking cybersecurity internships and junior roles in penetration testing, security engineering, or SOC/detection engineering."
};

// CNI Internship On-Site Case Study (Controlled Environment - No External Repo)
export const CNI_CASE_STUDY: InternshipCaseStudy = {
  id: "cni-web-defense",
  title: "Layered Web Application Security Setup",
  organization: "Centre National de l'Informatique (CNI)",
  period: "Cybersecurity Internship",
  role: "Cybersecurity Intern",
  environment: "Controlled Test Environment (Hardened Linux Server with DVWA)",
  summary: "During my cybersecurity internship at the Centre National de l’Informatique (CNI), I designed and evaluated a layered security setup for a web application in a controlled environment. The work combined Linux server hardening, network protections, and a web application firewall using BunkerWeb, ModSecurity, and OWASP CRS. I assessed the setup with controlled tests covering common web attacks and reviewed how the protections handled those requests.",
  architecture: [
    "Client Request",
    "BunkerWeb WAF (ModSecurity + OWASP CRS 942100+)",
    "Nginx Reverse Proxy & HTTP Security Headers",
    "PHP-FPM Application Processor",
    "Web Application (DVWA in controlled test lab)",
    "MariaDB Database Backend"
  ],
  keyActions: [
    {
      category: "Linux Server Hardening",
      details: "Configured SSH with Ed25519 key-only authentication, disabled direct root login, set a non-standard SSH port, enforced PAM password complexity controls, and configured stateful firewall rules (UFW) with Fail2Ban rate-limiting."
    },
    {
      category: "WAF & Reverse Proxy Integration",
      details: "Deployed BunkerWeb integrating ModSecurity with the OWASP Core Rule Set (CRS 942100+), configured rate limiting, hardened TLS settings, and set security headers (X-Frame-Options, CSP, HSTS)."
    },
    {
      category: "Controlled Attack Testing",
      details: "Conducted structured test requests covering common web attack categories including SQL Injection, Cross-Site Scripting (XSS), OS Command Injection, and Local File Inclusion (LFI) in a controlled test environment."
    },
    {
      category: "Logging & Defense Review",
      details: "Analyzed web server and WAF alert logs to review how attack patterns were intercepted and logged, examining the correlation between CRS rule triggers and HTTP 403 response actions."
    }
  ],
  tools: [
    "BunkerWeb WAF",
    "ModSecurity",
    "OWASP CRS",
    "Nginx",
    "Linux Server Hardening",
    "UFW",
    "Fail2Ban",
    "DVWA",
    "PHP-FPM",
    "MariaDB"
  ],
  outcome: "Demonstrated how defense-in-depth reduces exposure by combining perimeter web application firewall filtering with host-level hardening controls in a controlled lab setup."
};

// Verified Public GitHub Repositories
export const PROJECTS: Project[] = [
  {
    id: "soc-homelab",
    title: "SOC Homelab & Alert Triage Automation",
    tag: "SIEM & Detection",
    category: "Blue Team / SOC",
    summary: "Multi-node detection homelab deploying Wazuh SIEM across Linux and Windows endpoints, mapped to MITRE ATT&CK techniques with an n8n automated triage pipeline.",
    tools: ["Wazuh SIEM", "Atomic Red Team", "n8n Automation", "auditd", "Windows Event Logs", "Docker", "Python", "Ubuntu Server"],
    what: "A distributed detection engineering lab designed to ingest telemetry from Ubuntu Linux and Windows 11 agents into a centralized Wazuh SIEM, with an automated triage workflow.",
    why: "To gain hands-on experience with endpoint log collection, adversary emulation, detection rule tuning, and reducing alert triage overhead.",
    objective: "Configure endpoint telemetry agents, run controlled adversary simulations with Atomic Red Team, tune detection rules, and build an automated webhook pipeline for alert parsing.",
    did: [
      "Deployed a multi-node environment consisting of a Wazuh server (Manager, Indexer, Dashboard) and active agents on Ubuntu and Windows endpoints.",
      "Conducted controlled adversary technique tests using Atomic Red Team covering credential access (T1110), execution (T1059), and valid accounts (T1078).",
      "Constructed an automated n8n workflow triggered by Wazuh alert webhooks to parse raw event telemetry and format structured incident summaries for analyst review.",
      "Documented detection triggers and MITRE ATT&CK technique mappings in a structured lab write-up."
    ],
    skills: ["Detection Engineering", "MITRE ATT&CK Mapping", "Log Analysis", "SOAR Automation", "Wazuh SIEM"],
    outcome: "Functional homelab pipeline demonstrating end-to-end telemetry flow from simulated endpoint activity to SIEM rule alerts and automated notification delivery.",
    relevance: "Directly applicable to SOC Tier-1/2 workflows, detection engineering, and incident response operations.",
    repoUrl: "https://github.com/achref891/soc-homelab",
    featured: true,
    status: "Completed"
  },
  {
    id: "security-writeups",
    title: "Security Research & CTF Cryptanalysis",
    tag: "Security Research",
    category: "Security Research",
    summary: "Repository of offensive security writeups, mathematical cryptanalysis solvers (RSA small-exponent, Vigenère), and documented TryHackMe lab walkthroughs.",
    tools: ["Python", "Cryptool", "Burp Suite", "Nmap", "Wireshark", "TryHackMe", "picoCTF"],
    what: "A documented collection of technical security analyses, cryptographic exploit scripts, and step-by-step CTF challenge solutions.",
    why: "To study algorithmic weaknesses in cryptosystems and document repeatable methodology for vulnerability identification and privilege escalation.",
    objective: "Deconstruct cryptographic vulnerabilities with Python tooling and document structured methodology for web exploitation and local privilege escalation.",
    did: [
      "Authored automated Python cryptanalysis scripts solving polyalphabetic frequency analysis for Vigenère ciphers on picoCTF challenges.",
      "Implemented a direct small-exponent recovery script in Python exploiting unpadded RSA with public exponent e=3.",
      "Documented comprehensive walkthroughs for TryHackMe rooms ('Retro' and 'Badbyte'), detailing web reconnaissance, CVE exploitation, and Windows privilege escalation vectors."
    ],
    skills: ["Cryptanalysis", "Python Scripting", "Privilege Escalation", "Vulnerability Research", "Technical Documentation"],
    outcome: "Published open-source repository featuring validated challenge walkthroughs, analytical notes, and reproducible Python analysis scripts.",
    relevance: "Demonstrates offensive analytical methodology, mathematical problem-solving, and clear technical communication.",
    repoUrl: "https://github.com/achref891/security-writeups",
    featured: true,
    status: "Completed"
  },
  {
    id: "smart-contract-lab",
    title: "Ethereum Smart Contract Security Lab",
    tag: "Smart Contract Security",
    category: "Security Research",
    summary: "Vulnerability analysis lab researching EVM access control vulnerabilities, specifically tx.origin phishing attack surfaces and secure msg.sender patterns.",
    tools: ["Solidity", "Remix IDE", "Hardhat", "EVM Sandbox", "MetaMask"],
    what: "A focused smart contract security lab demonstrating why authenticating callers using tx.origin introduces phishing vulnerabilities that can be exploited by intermediary contracts.",
    why: "Smart contract logic flaws are immutable once deployed; understanding EVM execution context is essential for auditing decentralized protocols.",
    objective: "Simulate a complete authorization hijack in a controlled EVM development environment and demonstrate recommended remediation patterns.",
    did: [
      "Developed a vulnerable Solidity vault contract that incorrectly relies on tx.origin for owner authorization.",
      "Created an exploit contract demonstrating how a legitimate user can be tricked into triggering an unintended transfer to an attacker address.",
      "Implemented secure remediation using msg.sender and established OpenZeppelin Ownable access control patterns."
    ],
    skills: ["Solidity Security", "Smart Contract Auditing", "EVM Execution Context", "Access Control Remediation"],
    outcome: "Demonstrated the complete exploit loop in a controlled EVM environment and documented best practices for secure authorization.",
    relevance: "Highlights attention to logic flaws and access control boundaries across decentralized systems.",
    repoUrl: "https://github.com/achref891/Ethereum-Smart-Contract-Security-Exploitation-Lab",
    featured: true,
    status: "Completed"
  },
  {
    id: "studymate-ai",
    title: "StudyMate AI – ReAct Reasoning Assistant",
    tag: "AI & Automation",
    category: "AI & Automation",
    summary: "Agentic reasoning assistant built with LangChain ReAct loops, custom document ingestion tools, and a Gradio interface powered by Google Gemini.",
    tools: ["Python", "LangChain", "ReAct Loop", "Google Gemini API", "Gradio", "PyMuPDF"],
    what: "A multi-step reasoning application that digests technical PDFs and autonomously structures flashcards, conceptual quizzes, and revision schedules.",
    why: "To explore agentic tool-use architectures, multi-step deterministic reasoning loops, and practical API integration.",
    objective: "Implement a LangChain ReAct loop capable of coordinating specialized Python tools for document parsing, extraction, and structured output formatting.",
    did: [
      "Engineered an agentic ReAct loop that iteratively plans and calls tools based on user objectives.",
      "Built custom Python tools using PyMuPDF for document text extraction and question-generation logic.",
      "Integrated the Gemini API and exposed an interactive Gradio web interface."
    ],
    skills: ["Python", "LangChain", "Agentic Workflows", "API Integration", "Tool Development"],
    outcome: "Interactive learning assistant capable of ingesting documentation and generating formatted study materials through multi-step reasoning.",
    relevance: "The underlying principles of LLM tool-calling and structured parsing translate directly to automated security alert enrichment.",
    repoUrl: "https://github.com/achref891/studymate-ai",
    featured: true,
    status: "Completed"
  },
  {
    id: "web-dev-stack",
    title: "Full-Stack Web Application (Project_PHP_JS)",
    tag: "Web Development",
    category: "Development",
    summary: "Full-stack web application developed with PHP, MySQL database operations, and modular JavaScript with a Gulp build pipeline.",
    tools: ["PHP", "JavaScript", "MySQL", "HTML5/CSS3", "Gulp", "Babel"],
    what: "An end-to-end web application with structured database models, dynamic front-end interactions, and an asset bundling pipeline.",
    why: "A comprehensive understanding of software engineering and web application architecture is prerequisite to effective web penetration testing.",
    objective: "Build a modular web application with dynamic data persistence, client-side validation, and automated asset compilation.",
    did: [
      "Implemented backend application logic in PHP and integrated structured relational MySQL database queries.",
      "Constructed client-side UI components using modern ES6 JavaScript and responsive CSS layout techniques.",
      "Configured a Gulp build workflow for asset minification, transpilation, and live development testing."
    ],
    skills: ["PHP Backend", "Database Architecture", "Modern JavaScript", "Web Build Tooling"],
    outcome: "Functional responsive web application demonstrating end-to-end full-stack software development competency.",
    relevance: "Understanding web architectures from a developer's perspective provides valuable insight when identifying application logic flaws during security assessments.",
    repoUrl: "https://github.com/achref891/Project_PHP_JS",
    featured: false,
    status: "Completed"
  }
];

export const CERTIFICATIONS: Certification[] = [
  {
    id: "ejptv2",
    name: "eJPT – Junior Penetration Tester",
    code: "eJPTv2",
    issuer: "INE Security",
    year: "Target / In Preparation (2026)",
    why: "Hands-on penetration testing curriculum focusing on practical assessment methodology: network reconnaissance, vulnerability identification, host exploitation, and internal pivoting.",
    skills: [
      "Network Penetration Testing",
      "Vulnerability Assessment",
      "Host Exploitation",
      "Metasploit",
      "Network Pivoting",
      "Port & Service Enumeration"
    ],
    badgeColor: "cyan",
    status: "INE Security Practical Assessment",
    verificationNote: "INE Security Hands-On Penetration Testing Curriculum"
  },
  {
    id: "ewpt",
    name: "eWPT – Web Application Penetration Tester",
    code: "eWPT",
    issuer: "INE Security",
    year: "Target / In Preparation (2026)",
    why: "Specialized web application security curriculum focusing on identifying, exploiting, and remediating web vulnerabilities across the OWASP Top 10 and business logic flaw categories.",
    skills: [
      "OWASP Top 10",
      "SQL Injection",
      "Cross-Site Scripting (XSS)",
      "Authentication Flaws",
      "Input Validation & WAF Evasion",
      "API Security Testing"
    ],
    badgeColor: "blue",
    status: "INE Security Practical Assessment",
    verificationNote: "INE Security Web Application Security Assessment"
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Offensive Security & Web Pentesting",
    tag: "OFFENSIVE // RED TEAM",
    iconName: "Crosshair",
    accent: "magenta",
    skills: [
      { name: "Web Application Pentesting (OWASP Top 10)", desc: "Assessment of SQLi, XSS, Command Injection, LFI/RFI, and broken access controls." },
      { name: "Burp Suite Professional & Community", desc: "HTTP traffic interception, repeater analysis, intruder testing, and active scanning." },
      { name: "Nmap & Network Enumeration", desc: "Port scanning, service version detection, NSE scripts, and network topology mapping." },
      { name: "Metasploit Framework & Hydra", desc: "Controlled exploitation testing, auxiliary scanners, and credential brute-force simulation." },
      { name: "Privilege Escalation", desc: "Basic Linux and Windows privilege escalation analysis, misconfiguration identification, and SUID auditing." }
    ]
  },
  {
    title: "SOC & Detection Engineering",
    tag: "DEFENSIVE // BLUE TEAM",
    iconName: "ShieldAlert",
    accent: "cyan",
    skills: [
      { name: "Wazuh SIEM Platform", desc: "Deployment of manager, indexer, and dashboard; configuring agent telemetry and monitoring events." },
      { name: "Detection Rules & Decoders", desc: "Customizing XML rules and regex decoders to detect anomalous behavior and reduce noise." },
      { name: "Endpoint Telemetry (auditd, Sysmon, Event Logs)", desc: "Collection and analysis of Linux audit records and Windows Security Event logs." },
      { name: "MITRE ATT&CK Mapping", desc: "Correlating simulated adversary behaviors to technique identifiers (T1110, T1059, T1078)." },
      { name: "File Integrity Monitoring (FIM)", desc: "Auditing critical system directories (/etc, /bin, System32) for unexpected file changes." }
    ]
  },
  {
    title: "Hardening & Network Infrastructure",
    tag: "SYSTEMS // DEFENSE",
    iconName: "Server",
    accent: "blue",
    skills: [
      { name: "BunkerWeb & ModSecurity WAF", desc: "Deploying web application firewalls with OWASP Core Rule Set (CRS 942100+) and rate limiting." },
      { name: "Linux Server Hardening", desc: "Ed25519 SSH key configuration, non-standard ports, disabling root login, and PAM controls." },
      { name: "Firewalls (UFW, iptables, Fail2Ban)", desc: "Stateful host firewall rules, brute-force connection throttling, and IP filtering." },
      { name: "Network Fundamentals & Protocols", desc: "In-depth understanding of TCP/IP handshakes, DNS, HTTP/S headers, routing, and subnetting." },
      { name: "Wireshark Packet Analysis", desc: "Capturing network traffic, protocol inspection, and analyzing communication handshakes." }
    ]
  },
  {
    title: "Scripting & Security Automation",
    tag: "AUTOMATION // CODE",
    iconName: "Code2",
    accent: "purple",
    skills: [
      { name: "Python Scripting", desc: "Writing custom exploit scripts, log parsing utilities, cryptanalysis tools, and API clients." },
      { name: "Bash & Shell Scripting", desc: "Automating routine administration, server configuration, and test execution on Linux." },
      { name: "n8n Workflow Automation", desc: "Constructing event-driven pipelines from SIEM alert webhooks to automated notification triage." },
      { name: "Docker & Containerization", desc: "Setting up reproducible multi-container test labs and isolated application environments." },
      { name: "Git & Version Control", desc: "Source control workflow, code review discipline, and open-source documentation on GitHub." }
    ]
  }
];

export const SECURITY_WRITEUPS: SecurityWriteup[] = [
  {
    id: "vigenere-cipher",
    title: "PicoCTF: Vigenère Cipher Cryptanalysis",
    category: "Cryptography",
    platform: "picoCTF",
    date: "Research",
    summary: "Mathematical breakdown of polyalphabetic substitution and frequency analysis; constructed an automated Python script to crack ciphertext.",
    keyTechnique: "Kasiski examination & automated frequency analysis",
    link: "https://github.com/achref891/security-writeups"
  },
  {
    id: "mini-rsa",
    title: "PicoCTF: Mini RSA Small Exponent Attack",
    category: "Cryptography",
    platform: "picoCTF",
    date: "Research",
    summary: "Exploitation of RSA implementations using small public exponent (e=3) without adequate padding; computed direct root recovery of ciphertext in Python.",
    keyTechnique: "Low Public Exponent Attack (e=3, small root recovery)",
    link: "https://github.com/achref891/security-writeups"
  },
  {
    id: "tryhackme-retro",
    title: "TryHackMe: Retro Room Walkthrough",
    category: "TryHackMe",
    platform: "TryHackMe",
    date: "Lab Walkthrough",
    summary: "Comprehensive penetration test involving web enumeration, WordPress CMS reconnaissance, credential harvesting, and Windows privilege escalation.",
    keyTechnique: "Web enumeration & Windows local privilege escalation",
    link: "https://github.com/achref891/security-writeups"
  },
  {
    id: "tryhackme-badbyte",
    title: "TryHackMe: Badbyte Lab Defense & Exploit",
    category: "TryHackMe",
    platform: "TryHackMe",
    date: "Lab Walkthrough",
    summary: "Walkthrough analyzing training ground challenges, port knocking, reverse shell handling, and post-exploitation persistence mechanisms.",
    keyTechnique: "Port knocking, binary analysis & persistence analysis",
    link: "https://github.com/achref891/security-writeups"
  },
  {
    id: "tx-origin-phishing",
    title: "Ethereum: tx.origin Phishing Access Control Vulnerability",
    category: "Smart Contract",
    platform: "EVM Lab",
    date: "Research",
    summary: "Detailed security analysis demonstrating why authenticating callers via tx.origin allows intermediate proxy contracts to subvert authorization.",
    keyTechnique: "tx.origin vs msg.sender access control subversion",
    link: "https://github.com/achref891/Ethereum-Smart-Contract-Security-Exploitation-Lab"
  }
];

export const TIMELINE: TimelineEvent[] = [
  {
    year: "Expected 2028",
    role: "Engineering Degree in Computer Science — Cybersecurity",
    institution: "TEK-UP University of Digital Sciences",
    location: "Tunis, Tunisia",
    type: "Education",
    summary: "Specialized engineering program focused on offensive security, defensive architecture, and security operations.",
    details: [
      "Core curriculum in network security, web application security, cryptography, and systems engineering.",
      "Active participant in Securinets TEK-UP cybersecurity club and competitive CTF events.",
      "Hands-on lab development covering SIEM deployment (Wazuh), adversary emulation (Atomic Red Team), and security automation."
    ],
    tags: ["TEK-UP", "Engineering Degree", "Securinets", "CTF", "Offensive Security"]
  },
  {
    year: "Summer 2024",
    role: "Cybersecurity Engineering Intern",
    institution: "Centre National de l'Informatique (CNI)",
    location: "Tunis, Tunisia",
    type: "Experience",
    summary: "Designed and evaluated a layered security setup for a web application in a controlled test environment.",
    details: [
      "Implemented a defense-in-depth architecture combining Linux server hardening, network protections, and a web application firewall.",
      "Configured BunkerWeb WAF with ModSecurity and OWASP Core Rule Set (CRS 942100+), rate-limiting, and hardened HTTP headers.",
      "Applied host hardening: Ed25519 key-only SSH, non-standard SSH port, root login prohibited, UFW firewall, Fail2Ban, and PAM controls.",
      "Assessed the setup with controlled tests covering common web attacks (SQLi, XSS, Command Injection, LFI) and reviewed how protections handled requests."
    ],
    tags: ["CNI", "BunkerWeb WAF", "ModSecurity", "OWASP CRS", "Linux Hardening", "Controlled Environment"]
  },
  {
    year: "2022 – 2025",
    role: "Bachelor's Degree in Telecommunications",
    institution: "Faculty of Sciences of Bizerte",
    location: "Bizerte, Tunisia",
    type: "Education",
    summary: "Undergraduate degree in telecommunications, network architectures, and signal fundamentals.",
    details: [
      "Acquired strong foundations in the OSI model, TCP/IP protocol suite, routing and switching, and packet dynamics.",
      "Conducted practical labs in network configuration, subnetting, and protocol analysis using Wireshark.",
      "Built low-level analytical thinking essential for network security and traffic inspection."
    ],
    tags: ["Faculty of Sciences of Bizerte", "Telecommunications", "TCP/IP", "Networking", "Wireshark"]
  }
];

// Sample lab log entry for honest, clearly labeled demonstration of detection concepts
export const SIMULATED_LAB_LOGS = [
  { time: "10:14:02", category: "TELEMETRY", text: "[Atomic Red Team] T1110.001 simulation triggered on test agent (192.168.1.105)" },
  { time: "10:14:03", category: "DETECTION", text: "[Wazuh SIEM] Rule 5763: Multiple SSH authentication failures detected" },
  { time: "10:14:04", category: "RESPONSE",  text: "[Active Response] UFW rule appended: drop inbound from test IP" },
  { time: "10:14:10", category: "WAF_CRS",   text: "[ModSecurity] CRS Rule 942100 matched: SQLi pattern in GET parameter -> HTTP 403" },
  { time: "10:14:15", category: "TRIAGE",    text: "[n8n Pipeline] Webhook ingested alert -> generated analyst summary digest" }
];
