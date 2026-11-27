import { Project, Certification, SecurityWriteup, SkillCategory, TimelineEvent } from '../types';

export const PERSONAL_INFO = {
  name: "Achref Saidani",
  handle: "achref.sec",
  title: "Cybersecurity Enthusiast | Penetration Tester | Security Researcher",
  roles: [
    "Penetration Tester",
    "Security Researcher",
    "SOC & Detection Engineer",
    "Security Automation Specialist"
  ],
  status: "ONLINE // OPERATIONAL",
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
  shortBio: "I'm Achref Saidani, a cybersecurity engineering student at TEK-UP focused on offensive security, web application penetration testing, vulnerability assessment, and security automation. I bridge the loop between red and blue: attacking web applications to expose attack surfaces, then engineering robust detections and WAF rules to prove they get caught.",
  fullBio: "Cybersecurity engineering student at TEK-UP University with hands-on experience in Linux host hardening, web application security, SIEM monitoring, and detection engineering. Completed an offensive/defensive internship at Centre National de l'Informatique (CNI), building and validating layered WAF controls in a controlled DVWA environment. Developed Wazuh-based detection and automated active response labs mapped to MITRE ATT&CK; seeking cybersecurity engineering and penetration testing roles to contribute practical security skills.",
  summaryPoints: [
    "Offensive web security, manual vulnerability assessment & OWASP Top 10",
    "Wazuh SIEM detection engineering, Syslog, auditd, and Windows Event Log analysis",
    "Host defense hardening: BunkerWeb WAF, ModSecurity CRS, UFW, Fail2Ban, PAM",
    "Security automation: n8n pipelines, Python exploit tooling & AI alert triage"
  ],
  systemSpecs: {
    nodeId: "TUN-SEC-01",
    cipherSuite: "AES-256-GCM / Ed25519",
    defensePosture: "ACTIVE_MONITORING",
    stackCore: "Linux / Wazuh / Nginx / Python / Docker"
  }
};

export const PROJECTS: Project[] = [
  {
    id: "cni-web-defense",
    title: "Layered Web Security Architecture (CNI Internship)",
    tag: "Production Internship",
    category: "Offensive Security",
    summary: "Production-grade multi-tier web security architecture deployed at Centre National de l'Informatique, tested with before/after attack campaigns.",
    tools: ["BunkerWeb WAF", "ModSecurity", "OWASP CRS", "Nginx", "PHP-FPM", "DVWA", "MariaDB", "Ubuntu 24.04", "UFW", "Fail2Ban"],
    what: "A multi-layered defense architecture for public-facing web applications. Traffic flows through Client -> BunkerWeb WAF -> Nginx Reverse Proxy -> PHP-FPM -> Web App -> MariaDB.",
    why: "To demonstrate that no single defensive control is sufficient, and that defense-in-depth measurably slashes the exploitable attack surface.",
    objective: "Design, deploy, and empirically validate a hardened stack, then prove the mitigation efficacy of each defensive layer with reproducible attack campaigns.",
    did: [
      "Hardened Linux host: Ed25519 key-only SSH on custom port, root login prohibited, UFW stateful firewall, Fail2Ban brute-force throttling, PAM password compliance, rsyslog & logrotate.",
      "Deployed BunkerWeb (ModSecurity with OWASP Core Rule Set 942100+, rate limiting, rigorous HTTP security headers) as the perimeter fortress.",
      "Conducted before/after offensive campaigns covering SQL Injection, Reflected/Stored XSS, OS Command Injection, and Local File Inclusion (LFI).",
      "Documented mitigation metrics: all 4 test classes succeeded in baseline tests and returned HTTP 403 Forbidden after layered controls were applied."
    ],
    skills: ["Linux Hardening", "WAF Engineering", "Reverse-Proxy Architecture", "Web Pentesting", "Technical Reporting"],
    outcome: "WAF systematically blocked 100% of tested SQLi, XSS, Command Injection, and LFI payloads with HTTP 403 Forbidden responses, showing verifiable attack surface reduction.",
    relevance: "Since the majority of enterprise breaches start at the web layer, coupling WAF perimeter defense with host-level hardening mirrors how modern enterprises protect mission-critical workloads.",
    repoUrl: "https://github.com/achref891/PORTFOLIO",
    featured: true,
    status: "Complete"
  },
  {
    id: "soc-homelab",
    title: "SOC Homelab & Agentic AI Automation Pipeline",
    tag: "SIEM & Detection",
    category: "Blue Team / SOC",
    summary: "Complete home SOC infrastructure featuring Wazuh SIEM, Atomic Red Team adversary simulations, and n8n AI alert triage automation.",
    tools: ["Wazuh SIEM", "auditd", "Docker", "Atomic Red Team", "n8n", "AI LLM API", "Python", "Ubuntu 22.04", "Windows 11"],
    what: "A multi-node Security Operations Center homelab that ingests telemetry across Linux and Windows agents, maps adversary behaviors to MITRE ATT&CK, and automates triage via an AI SOAR pipeline.",
    why: "SOC analysts face acute alert fatigue. This lab tests how far automated enrichment and AI-assisted classification can safely streamline triage without obscuring raw indicators of compromise.",
    objective: "Validate Linux/Windows endpoint detection coverage and automate initial alert severity ranking and analyst summary generation.",
    did: [
      "Architected multi-node distributed lab: Machine 1 (Wazuh Manager/Indexer/Dashboard on Ubuntu Server), Machine 2 (Ubuntu Linux Agent), Machine 3 (Windows 11 Agent).",
      "Simulated 100+ telemetry events utilizing Atomic Red Team across 10+ MITRE ATT&CK techniques (T1110, T1059, T1078).",
      "Constructed an n8n workflow pipeline that receives Wazuh alert webhooks, queries an AI model API for automated severity triage, and outputs executive analyst briefs."
    ],
    skills: ["Detection Engineering", "MITRE ATT&CK Mapping", "SOAR Workflow Automation", "Alert Triage", "Log Analysis"],
    outcome: "Functional closed-loop pipeline from adversary simulation to SIEM alert generation and AI-synthesized triage briefs, validated against real attack vectors.",
    relevance: "Enables fast, prioritized alert triage in modern SOCs, helping tier-1 analysts respond to critical threats before lateral movement occurs.",
    repoUrl: "https://github.com/achref891/soc-homelab",
    featured: true,
    status: "Active Development"
  },
  {
    id: "ssh-active-response",
    title: "SSH Brute-Force Detection & Active Response",
    tag: "Threat Response",
    category: "Blue Team / SOC",
    summary: "High-fidelity detection, tuning, and automatic firewall blocking of adversary brute-force attacks mapped to MITRE T1110.001.",
    tools: ["Wazuh", "Hydra", "Custom Decoders & Rules", "Wazuh Active Response", "MITRE ATT&CK", "UFW"],
    what: "Controlled adversary brute-force attack against SSH services with real-time detection, custom regex decoders, and autonomous IP quarantine.",
    why: "SSH brute force remains one of the most common internet-facing attack vectors, making it an ideal case to implement the full detect-tune-respond lifecycle.",
    objective: "Reliably detect authentication spam, eliminate false positives through rule tuning, and trigger autonomous active response isolation.",
    did: [
      "Executed controlled Hydra simulation exceeding 500+ brute-force login attempts.",
      "Engineered custom Wazuh XML decoders and correlation rules to suppress noise while maintaining 100% detection accuracy.",
      "Configured Wazuh Active Response scripts to trigger immediate host firewall drops (iptables/UFW) against attacker IPs.",
      "Mapped the entire attack chain to MITRE ATT&CK T1110.001 and authored an incident response remediation brief."
    ],
    skills: ["Rule & Decoder Writing", "Active Response Scripts", "Incident Response", "Adversary Simulation"],
    outcome: "Attacking IP addresses were blocked automatically within milliseconds, noise was reduced to zero false alarms, and a full remediation report was created.",
    relevance: "Directly mirrors production incident response requirements for perimeter bastions and exposed public infrastructure.",
    repoUrl: "https://github.com/achref891/soc-homelab",
    featured: true,
    status: "Complete"
  },
  {
    id: "fim-monitoring",
    title: "Real-Time File Integrity Monitor (Linux & Windows)",
    tag: "Endpoint Defense",
    category: "Blue Team / SOC",
    summary: "Continuous real-time file integrity monitoring deployed across Ubuntu Linux and Windows 11 agents via Wazuh syscheck.",
    tools: ["Wazuh FIM", "Ubuntu 22.04 Agent", "Windows 11 Agent", "Windows Event Logs", "Syscheck"],
    what: "Real-time auditing of critical system directories (`/etc`, `/bin`, `C:\\Windows\\System32`) to detect unauthorized modifications, malware drops, and privilege escalation attempts.",
    why: "Unexpected file modifications are prime indicators of persistence, rootkit installation, or credential theft.",
    objective: "Configure real-time change detection, validate cryptographic hash alerts (SHA256), and establish an efficient alert triage routine.",
    did: [
      "Configured Wazuh `syscheck` on Ubuntu and Windows endpoints with real-time alerting on sensitive directories.",
      "Tested file creation, modification, attribute tampering, and deletion.",
      "Analyzed resulting SIEM alerts to establish triage priority and eliminate baseline operational noise."
    ],
    skills: ["FIM Engineering", "Endpoint Telemetry", "Cryptographic Hashing", "Triage Workflow"],
    outcome: "Verified 100% detection of unauthorized file writes with automated cryptographic hash difference logging.",
    relevance: "Essential for PCI-DSS, NIST compliance, and immediate detection of lateral persistence mechanisms.",
    repoUrl: "https://github.com/achref891/soc-homelab",
    status: "Complete"
  },
  {
    id: "security-writeups",
    title: "Security Research, CTF Challenges & Cryptanalysis",
    tag: "Offensive Research",
    category: "Security Research",
    summary: "Repository of offensive cybersecurity research, cryptographic vulnerability exploits (RSA, Vigenère), and TryHackMe lab walkthroughs.",
    tools: ["Python", "Cryptool", "Burp Suite", "Nmap", "Wireshark", "TryHackMe", "picoCTF"],
    what: "A repository of technical writeups and exploit scripts analyzing cryptographic weaknesses, web vulnerabilities, and complex CTF challenge rooms.",
    why: "Documenting exploit steps and underlying math deepens offensive understanding and allows technical peers to verify reasoning.",
    objective: "Deconstruct ciphers, reverse engineer challenges, and document reproducible exploit scripts for practical security labs.",
    did: [
      "PicoCTF Cryptography: Authored Python decoders breaking Vigenère cipher variations and solved small-exponent Mini RSA mathematical vulnerabilities.",
      "TryHackMe Labs: Completed and documented deep-dive walkthroughs for 'Retro Lab' (CVE analysis, privilege escalation) and 'Badbyte Lab'.",
      "Web Exploitation: Documented attack vectors spanning SQL Injection, Cross-Site Scripting, and authentication bypasses."
    ],
    skills: ["Cryptanalysis", "Exploit Scripting", "Privilege Escalation", "Vulnerability Research"],
    outcome: "Full repository of structured research notes, reproducible Python exploit scripts, and validated CTF flag extractions.",
    relevance: "Demonstrates core analytical problem-solving skills required for high-level penetration testing and vulnerability assessment.",
    repoUrl: "https://github.com/achref891/security-writeups",
    featured: true,
    status: "Complete"
  },
  {
    id: "smart-contract-lab",
    title: "Ethereum Smart Contract Security & Exploitation Lab",
    tag: "Web3 Security",
    category: "Security Research",
    summary: "Solidity vulnerability lab investigating critical EVM access control flaws, specifically tx.origin phishing attack surfaces.",
    tools: ["Solidity", "EVM", "Remix IDE", "Hardhat", "MetaMask"],
    what: "Smart contract research lab dissecting the vulnerability in using `tx.origin` for authorization instead of `msg.sender` in Ethereum contracts.",
    why: "Smart contract logic errors are immutable and directly lead to catastrophic fund draining; rigorous vulnerability research is essential.",
    objective: "Simulate and prove how malicious proxy contracts can hijack transactions from unsuspecting wallet owners to drain vault balances.",
    did: [
      "Authored vulnerable Solidity vault contract employing authorization checks based on `tx.origin`.",
      "Constructed malicious attack contract that lures the victim into executing a seemingly harmless transaction that triggers the vulnerability.",
      "Documented secure remediation patterns enforcing `msg.sender` and OpenZeppelin Ownable checks."
    ],
    skills: ["Smart Contract Auditing", "Solidity Security", "Access Control Vulnerabilities", "EVM Mechanics"],
    outcome: "Demonstrated full exploitation loop in controlled EVM environment and published remediation guide.",
    relevance: "Access control misconfigurations represent one of the most prevalent and costly exploit classes in decentralized finance.",
    repoUrl: "https://github.com/achref891/Ethereum-Smart-Contract-Security-Exploitation-Lab",
    status: "Complete"
  },
  {
    id: "studymate-ai",
    title: "StudyMate AI – LangChain ReAct Learning Assistant",
    tag: "AI Engineering",
    category: "AI & Automation",
    summary: "Agentic AI assistant built with LangChain ReAct reasoning loop, Gradio interface, PyMuPDF, and Google Gemini API.",
    tools: ["Python", "LangChain", "ReAct Framework", "Google Gemini API", "Gradio", "PyMuPDF"],
    what: "An agentic multi-step reasoning application that digests complex academic PDFs and autonomously generates QCM quizzes, flashcards, and revision schedules.",
    why: "To experiment with tool-calling LLM agents, multi-step deterministic reasoning, and practical developer ergonomics.",
    objective: "Implement a robust LangChain ReAct agent equipped with customized tools for document ingestion, quiz generation, and scheduling.",
    did: [
      "Engineered multi-tool ReAct agent architecture with explicit reasoning chains.",
      "Developed custom Python tools: PyMuPDF extractor, quiz generator, flashcard builder, and revision planner.",
      "Integrated Google Gemini API via clean environment configurations and exposed responsive Gradio web interface."
    ],
    skills: ["Agentic AI", "LangChain", "Python Tool Development", "Prompt Engineering"],
    outcome: "Deployed functional interactive assistant capable of analyzing complex documentation and synthesizing structured revision material.",
    relevance: "The same agentic reasoning principles apply directly to automated security alert investigation and threat hunting workflows.",
    repoUrl: "https://github.com/achref891/studymate-ai",
    status: "Complete"
  },
  {
    id: "web-dev-stack",
    title: "Responsive Web Application Stack (Project_PHP_JS)",
    tag: "Full Stack Dev",
    category: "Development",
    summary: "Full-stack web application development leveraging PHP, JavaScript, MySQL, and automated Gulp build pipelines.",
    tools: ["PHP", "JavaScript", "HTML5/CSS3", "MySQL", "Gulp", "Babel", "ThemeWagon"],
    what: "End-to-end full-stack web application featuring dynamic content rendering, database connectivity, and automated asset bundling.",
    why: "A comprehensive grasp of frontend and backend web architecture is prerequisite to effective web application penetration testing.",
    objective: "Build a production-structured web application with modular JavaScript, database operations, and automated pipeline tooling.",
    did: [
      "Engineered backend PHP logic and integrated structured MySQL database operations.",
      "Built dynamic UI with vanilla ES6 JavaScript, HTML5 semantic elements, and modern CSS layout structures.",
      "Configured Gulp workflows for automated transpilation, minification, and browser synchronization."
    ],
    skills: ["PHP Backend", "Modern JavaScript", "Database Design", "Build Automation"],
    outcome: "Production-ready, responsive web platform demonstrating full-lifecycle development competency.",
    relevance: "Deep insider knowledge of how developers build applications allows penetration testers to identify subtle logic flaws.",
    repoUrl: "https://github.com/achref891/Project_PHP_JS",
    status: "Complete"
  }
];

export const CERTIFICATIONS: Certification[] = [
  {
    id: "ejptv2",
    name: "eJPT – Junior Penetration Tester",
    code: "eJPTv2",
    issuer: "INE Security",
    year: "2026",
    why: "Validates practical hands-on methodology for network penetration testing, enumeration, host exploitation, and internal network pivoting.",
    skills: ["Network Pentesting", "Vulnerability Assessment", "Host Exploitation", "Metasploit", "Pivoting", "Active Reconnaissance"],
    badgeColor: "cyan",
    status: "Verified Credential",
    verificationNote: "Verified Practical Hands-on Examination"
  },
  {
    id: "ewpt",
    name: "eWPT – Web Application Penetration Tester",
    code: "eWPT",
    issuer: "INE Security",
    year: "2026",
    why: "Demonstrates deep proficiency in identifying, exploiting, and mitigating complex web application vulnerabilities (OWASP Top 10, business logic flaws, API security).",
    skills: ["OWASP Top 10", "SQL Injection", "XSS & CSRF", "Authentication Bypasses", "WAF Evasion", "API Security Testing"],
    badgeColor: "magenta",
    status: "Verified Credential",
    verificationNote: "Verified Web Application Practical Assessment"
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Blue Team & Monitoring",
    tag: "DETECTION // TELEMETRY",
    iconName: "ShieldAlert",
    accent: "cyan",
    skills: [
      { name: "Wazuh SIEM Platform", level: "Expert", desc: "Manager/indexer deployment, custom XML decoders, active response scripts" },
      { name: "OpenSearch Dashboards & Syslog", level: "Advanced", desc: "Log aggregation, query syntax, visualization, log correlation" },
      { name: "Threat Telemetry (auditd, Sysmon)", level: "Advanced", desc: "Windows Event Logs, Linux auditd journal, endpoint telemetry collection" },
      { name: "MITRE ATT&CK Mapping", level: "Advanced", desc: "Technique correlation (T1110, T1059, T1078), coverage gap analysis" },
      { name: "File Integrity Monitoring (FIM)", level: "Advanced", desc: "Real-time critical directory auditing, SHA256 integrity validation" }
    ]
  },
  {
    title: "Security Tools & Exploitation",
    tag: "RED TEAM // OFFENSIVE",
    iconName: "Crosshair",
    accent: "magenta",
    skills: [
      { name: "Burp Suite & Nmap", level: "Expert", desc: "HTTP proxy interception, custom intruder payloads, NSE network scanning" },
      { name: "Metasploit & Hydra", level: "Advanced", desc: "Adversary simulation, credential brute-forcing, post-exploitation" },
      { name: "BunkerWeb & ModSecurity", level: "Advanced", desc: "OWASP Core Rule Set (CRS 942100), rate limiting, security headers" },
      { name: "Atomic Red Team", level: "Proficient", desc: "Automated adversary technique execution, detection validation" },
      { name: "Web Pentesting (OWASP Top 10)", level: "Advanced", desc: "SQLi, XSS, Command Injection, LFI/RFI, parameter tampering" }
    ]
  },
  {
    title: "Networking & Architecture",
    tag: "PROTOCOLS // PACKETS",
    iconName: "Server",
    accent: "blue",
    skills: [
      { name: "Core Protocols (TCP/IP, DNS, HTTP/S)", level: "Expert", desc: "Deep packet analysis, handshake dynamics, OSI model fundamentals" },
      { name: "Routing, Switching & VLANs", level: "Advanced", desc: "Subnetting, traffic isolation, NAT configurations, packet capture" },
      { name: "Firewalls (UFW, iptables)", level: "Advanced", desc: "Stateful rule sets, Fail2Ban brute-force throttling, port knocking" },
      { name: "Secure Bastions (SSH Ed25519)", level: "Advanced", desc: "Key-only authentication, custom ports, root login disabled, PAM policies" },
      { name: "FTP, SSH & Network Services", level: "Proficient", desc: "Service enumeration, banner grabbing, cryptographic configuration" }
    ]
  },
  {
    title: "Scripting & Platforms",
    tag: "CODE // AUTOMATION",
    iconName: "Code2",
    accent: "purple",
    skills: [
      { name: "Python & Bash", level: "Advanced", desc: "Custom exploit scripts, log parsers, cryptographic solvers, automation" },
      { name: "n8n Workflow SOAR", level: "Advanced", desc: "SIEM alert webhooks, automated triage pipelines, LLM enrichment" },
      { name: "Linux (Ubuntu Server, Kali)", level: "Expert", desc: "Daemon management, systemd, hardening, kernel auditing" },
      { name: "Docker & Docker Compose", level: "Advanced", desc: "Containerized environments, multi-node lab setups, network bridges" },
      { name: "Git, GitHub & AWS", level: "Proficient", desc: "Cloud primitives, CI/CD, version control, build tools" }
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
    summary: "Mathematical breakdown of polyalphabetic substitution and frequency analysis; constructed automated Python script to crack ciphertext.",
    keyTechnique: "Kasiski examination & automated frequency analysis",
    link: "https://github.com/achref891/security-writeups"
  },
  {
    id: "mini-rsa",
    title: "PicoCTF: Mini RSA Small Exponent Attack",
    category: "Cryptography",
    platform: "picoCTF",
    date: "Research",
    summary: "Exploitation of RSA implementations using small public exponent (e=3) without adequate padding; computed direct cube root of ciphertext in Python.",
    keyTechnique: "Low Public Exponent Attack (e=3, small root recovery)",
    link: "https://github.com/achref891/security-writeups"
  },
  {
    id: "tryhackme-retro",
    title: "TryHackMe: Retro Room Walkthrough",
    category: "TryHackMe",
    platform: "TryHackMe",
    date: "Lab Walkthrough",
    summary: "End-to-end penetration test involving web enumeration, WordPress CMS reconnaissance, credential harvesting, and Windows privilege escalation.",
    keyTechnique: "CVE exploitation & Windows local privilege escalation",
    link: "https://github.com/achref891/security-writeups"
  },
  {
    id: "tryhackme-badbyte",
    title: "TryHackMe: Badbyte Lab Defense & Exploit",
    category: "TryHackMe",
    platform: "TryHackMe",
    date: "Lab Walkthrough",
    summary: "Comprehensive walkthrough analyzing custom training ground challenges, port knocking, reverse shells, and post-exploitation persistence.",
    keyTechnique: "Port knocking, binary analysis & persistence mechanisms",
    link: "https://github.com/achref891/security-writeups"
  },
  {
    id: "tx-origin-phishing",
    title: "Ethereum: tx.origin Phishing Access Control Vulnerability",
    category: "Smart Contract",
    platform: "EVM Lab",
    date: "Research",
    summary: "Detailed security analysis demonstrating why authenticating callers via tx.origin allows intermediate proxy contracts to drain funds via trick transactions.",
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
    details: [
      "Specialized engineering cycle in Cybersecurity, focusing on offensive testing, defense-in-depth, and security operations.",
      "Active member of the Securinets TEK-UP cybersecurity club and competitor in national & international CTFs.",
      "Building practical detection homelabs with Wazuh SIEM, Atomic Red Team, and AI automation."
    ],
    tags: ["TEK-UP", "Engineering Degree", "Securinets", "CTF", "Offensive Security"]
  },
  {
    year: "2026",
    role: "Verified Professional Certifications",
    institution: "INE Security",
    location: "Online / Practical Assessment",
    type: "Certification",
    details: [
      "Achieved eJPT (Junior Penetration Tester): Full hands-on network penetration testing, host exploitation, vulnerability identification, and pivoting.",
      "Achieved eWPT (Web Application Penetration Tester): Deep-dive web application methodology, OWASP Top 10 vulnerabilities, and security mitigations."
    ],
    tags: ["eJPT", "eWPT", "INE Security", "Penetration Testing"]
  },
  {
    year: "Summer 2026",
    role: "Cybersecurity Engineering Intern",
    institution: "Centre National de l'Informatique (CNI)",
    location: "Tunis, Tunisia",
    type: "Experience",
    details: [
      "Designed and validated a layered web-security environment on Ubuntu Server 24.04, routing traffic through BunkerWeb and Nginx to PHP-FPM, DVWA, and MariaDB.",
      "Hardened Linux host with Ed25519 SSH, disabled root login, non-standard SSH port, UFW, Fail2Ban, PAM password controls, and rsyslog/logrotate.",
      "Configured BunkerWeb with ModSecurity, OWASP Core Rule Set, rate limiting, and security headers.",
      "Conducted attack campaigns covering SQL injection, XSS, command injection, and LFI; all succeeded in baseline tests and returned HTTP 403 Forbidden after controls were applied."
    ],
    tags: ["CNI", "BunkerWeb WAF", "Linux Hardening", "ModSecurity", "OWASP CRS", "DVWA"]
  },
  {
    year: "2022 – 2025",
    role: "Bachelor's Degree in Telecommunications",
    institution: "Faculty of Sciences of Bizerte",
    location: "Bizerte, Tunisia",
    type: "Education",
    details: [
      "Completed foundational degree in Telecommunications, signal transmission, and network architectures.",
      "Mastered low-level packet flows, OSI model mechanics, TCP/IP handshakes, routing and switching, providing deep technical foundations for offensive network analysis."
    ],
    tags: ["Faculty of Sciences of Bizerte", "Telecommunications", "TCP/IP", "Networking", "Packets"]
  }
];

export const LIVE_TERMINAL_LOGS = [
  { time: "05:01:02", type: "CRIT", text: "[wazuh] rule:5763 sshd: brute force attempt from 192.168.1.105 (attempts=500+)" },
  { time: "05:01:03", type: "ACT",  text: "[active-response] executing firewall-drop on IP 192.168.1.105 -> SUCCESS (0ms)" },
  { time: "05:01:06", type: "INFO", text: "[bunkerweb] inbound: GET /catalog.php?id=1' OR '1'='1" },
  { time: "05:01:06", type: "WARN", text: "[modsecurity] CRS 942100 (SQLi Detected) -> HTTP 403 Forbidden" },
  { time: "05:01:09", type: "SOAR", text: "[n8n-pipeline] webhook triggered -> parsing telemetry payload..." },
  { time: "05:01:10", type: "AI",   text: "[agentic-ai] alert severity classified: HIGH -> generated analyst digest" },
  { time: "05:01:15", type: "SYS",  text: "[fim-audit] syscheck: /etc/shadow attribute integrity verified (SHA-256 match)" }
];
