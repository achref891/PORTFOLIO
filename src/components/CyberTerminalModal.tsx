import React, { useState, useRef, useEffect } from 'react';
import { Terminal as TerminalIcon, X, Maximize2, Minimize2, Sparkles, Download, Flag, Shield } from 'lucide-react';
import confetti from 'canvas-confetti';
import { PERSONAL_INFO, PROJECTS, CERTIFICATIONS } from '../data/portfolioData';
import { cyberSound } from '../utils/cyberSound';

interface CyberTerminalModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface CommandHistoryItem {
  command: string;
  output: React.ReactNode;
}

export const CyberTerminalModal: React.FC<CyberTerminalModalProps> = ({ isOpen, onClose }) => {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<CommandHistoryItem[]>([
    {
      command: 'welcome',
      output: (
        <div className="text-gray-300 space-y-1">
          <p className="text-cyber-cyan font-bold">
            🛡️ ACHREF SAIDANI // CYBER COMMAND INTERFACE [v2.4.0]
          </p>
          <p className="text-xs text-gray-400">
            Node: <span className="text-emerald-400">TUN-SEC-01</span> | Access Level: <span className="text-cyber-magenta font-bold">ROOT (OPERATIVE)</span>
          </p>
          <p className="text-xs text-gray-400">
            Type <span className="text-cyber-cyan font-bold">&apos;help&apos;</span> to inspect system commands, or find the hidden flag with <span className="text-cyber-magenta font-bold">&apos;cat flag.txt&apos;</span>.
          </p>
        </div>
      )
    }
  ]);
  const [commandIndex, setCommandIndex] = useState(-1);
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [isMaximized, setIsMaximized] = useState(false);
  const bottomRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      cyberSound.playChirp();
    }
  }, [isOpen]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  if (!isOpen) return null;

  const handleCommand = (cmd: string) => {
    const trimmed = cmd.trim();
    if (!trimmed) return;

    cyberSound.playKeyClick();
    setCommandHistory((prev) => [...prev, trimmed]);
    setCommandIndex(-1);

    const parts = trimmed.split(' ');
    const root = parts[0].toLowerCase();
    const arg = parts.slice(1).join(' ').toLowerCase();

    let output: React.ReactNode;

    switch (root) {
      case 'help':
        output = (
          <div className="space-y-1 text-xs">
            <p className="text-cyber-cyan font-bold mb-1">AVAILABLE OPERATIVE COMMANDS:</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-gray-300">
              <p><span className="text-cyber-green font-bold">whoami</span> - Inspect operative credentials &amp; identity</p>
              <p><span className="text-cyber-magenta font-bold">cat flag.txt</span> - Decrypt secret CTF operational flag</p>
              <p><span className="text-cyber-cyan font-bold">nmap</span> - Run port scan simulation on defense node</p>
              <p><span className="text-cyber-cyan font-bold">projects</span> - Query verified public security repositories</p>
              <p><span className="text-cyber-cyan font-bold">certs</span> - Verify eJPTv2 &amp; eWPT certification credentials</p>
              <p><span className="text-cyber-green font-bold">skills</span> - Dump verified red/blue technical stack</p>
              <p><span className="text-yellow-400 font-bold">download-cv</span> - Download official curriculum vitae (PDF)</p>
              <p><span className="text-cyber-purple font-bold">contact</span> - Output encrypted communication coordinates</p>
              <p><span className="text-gray-400 font-bold">clear</span> - Clear terminal buffer</p>
              <p><span className="text-red-400 font-bold">exit</span> - Close interactive terminal console</p>
            </div>
          </div>
        );
        break;

      case 'whoami':
        output = (
          <div className="text-xs space-y-1 text-gray-300">
            <p className="text-cyber-cyan font-bold">{PERSONAL_INFO.name}</p>
            <p><span className="text-gray-500">Title:</span> {PERSONAL_INFO.title}</p>
            <p><span className="text-gray-500">Education:</span> {PERSONAL_INFO.education} ({PERSONAL_INFO.degree})</p>
            <p><span className="text-gray-500">Internship:</span> {PERSONAL_INFO.internship} (Layered Web Security &amp; BunkerWeb WAF)</p>
            <p><span className="text-gray-500">Status:</span> <span className="text-cyber-green font-bold">AVAILABLE FOR ENGINEERING ROLES</span></p>
          </div>
        );
        break;

      case 'cat':
        if (arg === 'flag.txt' || arg === 'flag') {
          cyberSound.playAccessGranted();
          confetti({
            particleCount: 80,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#00f3ff', '#ff007f', '#9d4edd', '#00ff66']
          });
          output = (
            <div className="p-3 rounded bg-emerald-950/60 border border-emerald-500/50 space-y-1.5 text-xs">
              <div className="flex items-center space-x-2 text-emerald-400 font-bold">
                <Flag className="w-4 h-4 animate-bounce" />
                <span>[+] ACCESS GRANTED // CTF FLAG CAPTURED:</span>
              </div>
              <p className="font-mono-cyber text-sm text-yellow-300 font-extrabold tracking-widest bg-black/60 p-2 rounded border border-yellow-500/30 selection:bg-yellow-400 selection:text-black">
                FLAG&#123;4chr3f_cyp3r_0p3r4t1v3_2026&#125;
              </p>
              <p className="text-[10px] text-gray-400">
                You bypassed security protocols. Telemetry confirms candidate proficiency in curiosity &amp; exploitation!
              </p>
            </div>
          );
        } else if (arg === 'skills.txt') {
          output = <p className="text-xs text-gray-300">Wazuh SIEM, Burp Suite, Nmap, BunkerWeb, ModSecurity, OWASP CRS, Python, Docker, Linux, Hydra, n8n</p>;
        } else {
          output = <p className="text-xs text-red-400">cat: {arg || 'file'}: No such file or directory. Try &apos;cat flag.txt&apos;</p>;
        }
        break;

      case 'flag':
        handleCommand('cat flag.txt');
        return;

      case 'nmap':
      case 'scan':
        output = (
          <div className="text-xs font-mono-cyber space-y-1 text-gray-300">
            <p className="text-cyber-cyan font-bold">Starting Nmap 7.94 ( https://nmap.org ) at 2026-11-27 05:00 CET</p>
            <p>Nmap scan report for TUN-SEC-01 (10.0.0.1)</p>
            <p className="text-gray-400">Host is up (0.00032s latency).</p>
            <div className="pt-1 text-[11px]">
              <p className="text-gray-500 font-bold">PORT     STATE SERVICE       VERSION</p>
              <p><span className="text-cyber-green font-bold">22/tcp   open</span>  ssh           OpenSSH 9.6p1 (Ed25519 Key-Only)</p>
              <p><span className="text-cyber-green font-bold">80/tcp   open</span>  http          BunkerWeb WAF (ModSecurity CRS 942100)</p>
              <p><span className="text-cyber-green font-bold">443/tcp  open</span>  ssl/https     Nginx Reverse Proxy (TLS 1.3 Strict)</p>
              <p><span className="text-cyber-green font-bold">5601/tcp open</span>  kibana/wazuh  Wazuh Dashboard 4.14</p>
              <p><span className="text-cyber-magenta font-bold">5678/tcp open</span>  n8n-webhook   SOAR Agentic AI Automation Pipeline</p>
            </div>
            <p className="text-emerald-400 font-bold pt-1">Service detection performed. 0 vulnerabilities exposed. Hardened state confirmed.</p>
          </div>
        );
        break;

      case 'projects':
        output = (
          <div className="space-y-1 text-xs">
            <p className="text-cyber-cyan font-bold">VERIFIED GITHUB REPOSITORIES:</p>
            {PROJECTS.map((p, i) => (
              <p key={i} className="text-gray-300">
                <span className="text-cyber-magenta font-bold">[{i + 1}]</span> <span className="text-white font-bold">{p.title}</span> — <a href={p.repoUrl} target="_blank" rel="noopener noreferrer" className="text-cyber-cyan hover:underline">{p.repoUrl}</a>
              </p>
            ))}
          </div>
        );
        break;

      case 'certs':
        output = (
          <div className="space-y-1 text-xs">
            <p className="text-cyber-cyan font-bold">VERIFIED PROFESSIONAL CREDENTIALS:</p>
            {CERTIFICATIONS.map((c, i) => (
              <p key={i} className="text-gray-300">
                <span className="text-cyber-green font-bold">✓</span> <span className="text-white font-bold">{c.name}</span> ({c.issuer}, {c.year}) — <span className="text-gray-400">{c.verificationNote}</span>
              </p>
            ))}
          </div>
        );
        break;

      case 'skills':
        output = (
          <div className="space-y-1.5 text-xs text-gray-300">
            <p><span className="text-cyber-cyan font-bold">Blue Team &amp; SIEM:</span> Wazuh, OpenSearch, auditd, Syslog, FIM, MITRE ATT&CK</p>
            <p><span className="text-cyber-magenta font-bold">Security Tools:</span> BunkerWeb, ModSecurity, OWASP CRS, Burp Suite, Nmap, Metasploit, Hydra</p>
            <p><span className="text-cyber-blue font-bold">Networking:</span> TCP/IP, DNS, HTTP/S, SSH, FTP, NAT, VLANs, routing &amp; switching, firewalls</p>
            <p><span className="text-cyber-purple font-bold">Scripting &amp; Platforms:</span> Python, Bash, n8n, Linux, Windows, Docker, Git/GitHub, AWS</p>
          </div>
        );
        break;

      case 'download-cv':
      case 'cv':
      case 'resume':
        const link = document.createElement('a');
        link.href = PERSONAL_INFO.cvFile;
        link.download = 'Achref_Saidani_CV.pdf';
        link.click();
        output = (
          <div className="text-xs text-cyber-green flex items-center space-x-1.5 font-bold">
            <Download className="w-4 h-4 text-cyber-green animate-bounce" />
            <span>[+] CV dispatch initiated! Downloading Achref_Saidani_CV.pdf...</span>
          </div>
        );
        break;

      case 'contact':
        output = (
          <div className="space-y-1 text-xs text-gray-300">
            <p><span className="text-gray-500">Email:</span> <a href={`mailto:${PERSONAL_INFO.email}`} className="text-cyber-cyan hover:underline font-bold">{PERSONAL_INFO.email}</a></p>
            <p><span className="text-gray-500">Phone:</span> <span className="text-white font-bold">{PERSONAL_INFO.phone}</span></p>
            <p><span className="text-gray-500">LinkedIn:</span> <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noopener noreferrer" className="text-cyber-cyan hover:underline">{PERSONAL_INFO.linkedin}</a></p>
            <p><span className="text-gray-500">GitHub:</span> <a href={PERSONAL_INFO.github} target="_blank" rel="noopener noreferrer" className="text-cyber-magenta hover:underline">{PERSONAL_INFO.github}</a></p>
          </div>
        );
        break;

      case 'clear':
      case 'cls':
        setHistory([]);
        return;

      case 'exit':
      case 'quit':
        onClose();
        return;

      default:
        cyberSound.playWarning();
        output = (
          <p className="text-xs text-red-400">
            command not found: {trimmed}. Type <span className="text-cyber-cyan font-bold">&apos;help&apos;</span> for available commands.
          </p>
        );
        break;
    }

    setHistory((prev) => [...prev, { command: trimmed, output }]);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleCommand(input);
      setInput('');
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (commandHistory.length > 0) {
        const nextIdx = commandIndex === -1 ? commandHistory.length - 1 : Math.max(0, commandIndex - 1);
        setCommandIndex(nextIdx);
        setInput(commandHistory[nextIdx]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (commandIndex !== -1) {
        const nextIdx = commandIndex + 1;
        if (nextIdx < commandHistory.length) {
          setCommandIndex(nextIdx);
          setInput(commandHistory[nextIdx]);
        } else {
          setCommandIndex(-1);
          setInput('');
        }
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md">
      <div 
        className={`w-full cyber-panel rounded-xl border border-cyber-cyan/40 shadow-[0_0_50px_rgba(0,243,255,0.25)] flex flex-col font-mono-cyber overflow-hidden transition-all duration-200 ${
          isMaximized ? 'h-[96vh] max-w-[98vw]' : 'h-[620px] max-w-3xl'
        }`}
        onClick={() => inputRef.current?.focus()}
      >
        {/* Terminal Header Bar */}
        <div className="flex items-center justify-between px-4 py-2.5 bg-[#060a1d] border-b border-cyber-cyan/25 select-none text-xs">
          <div className="flex items-center space-x-2">
            <div className="flex space-x-1.5">
              <button 
                onClick={onClose} 
                className="w-3 h-3 rounded-full bg-red-500/80 hover:bg-red-400 transition-colors"
                title="Close"
              />
              <button 
                onClick={() => setIsMaximized(!isMaximized)} 
                className="w-3 h-3 rounded-full bg-yellow-500/80 hover:bg-yellow-400 transition-colors"
                title="Toggle Size"
              />
              <span className="w-3 h-3 rounded-full bg-green-500/80 inline-block" />
            </div>
            <span className="text-cyber-cyan font-bold tracking-wider flex items-center space-x-1.5 pl-2">
              <TerminalIcon className="w-3.5 h-3.5 text-cyber-cyan" />
              <span>bash - operative@achref.sec: ~</span>
            </span>
          </div>

          <div className="flex items-center space-x-3 text-gray-400 text-[11px]">
            <span className="text-emerald-400 font-bold hidden sm:inline">CTF MODE: ACTIVE</span>
            <button
              onClick={() => setIsMaximized(!isMaximized)}
              className="p-1 hover:text-cyber-cyan transition-colors"
              title={isMaximized ? 'Restore' : 'Maximize'}
            >
              {isMaximized ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
            </button>
            <button
              onClick={onClose}
              className="p-1 hover:text-cyber-magenta transition-colors"
              title="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Terminal Output Area */}
        <div className="flex-1 p-4 bg-[#030612]/95 overflow-y-auto space-y-3 text-xs leading-relaxed">
          {history.map((item, idx) => (
            <div key={idx} className="space-y-1">
              <div className="flex items-center space-x-2 text-cyber-cyan">
                <span className="text-cyber-magenta font-bold">operative@TUN-SEC-01:~$</span>
                <span className="text-white font-semibold">{item.command}</span>
              </div>
              <div className="pl-3">{item.output}</div>
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        {/* Input Bar */}
        <div className="p-3 bg-[#060a1d] border-t border-cyber-cyan/20 flex items-center space-x-2 text-xs">
          <span className="text-cyber-magenta font-bold shrink-0">operative@TUN-SEC-01:~$</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="type 'help', 'cat flag.txt', 'whoami', 'download-cv'..."
            className="flex-1 bg-transparent text-white focus:outline-none placeholder-gray-600 font-mono-cyber caret-cyber-cyan"
            autoFocus
          />
        </div>
      </div>
    </div>
  );
};
