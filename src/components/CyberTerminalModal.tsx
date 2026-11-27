import React, { useState, useRef, useEffect } from 'react';
import { Terminal as TerminalIcon, X, Maximize2, Minimize2, Flag, Lock, Unlock, Key, CheckCircle2 } from 'lucide-react';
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
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [history, setHistory] = useState<CommandHistoryItem[]>([
    {
      command: 'system-init',
      output: (
        <div className="text-gray-300 space-y-1.5 font-mono-cyber">
          <p className="text-cyber-cyan font-bold flex items-center space-x-2">
            <Lock className="w-3.5 h-3.5 text-cyber-magenta animate-pulse" />
            <span>ACHREF.SEC // RESTRICTED OPERATIVE SHELL [v2.4]</span>
          </p>
          <p className="text-[11px] text-gray-400">
            Node: <span className="text-emerald-400">TUN-SEC-01</span> | Session: <span className="text-yellow-400">RESTRICTED_GUEST</span>
          </p>
          <div className="p-2.5 rounded bg-[#080d26] border border-cyber-cyan/20 text-xs space-y-1">
            <p className="text-cyber-magenta font-bold">🔒 CTF CHALLENGE: CAPTURE THE SECRET FLAG</p>
            <p className="text-gray-300 text-[11px]">
              The operational flag is encrypted in a secured vault. Type <span className="text-cyber-cyan font-bold">&apos;ls&apos;</span> to inspect directory contents and inspect <span className="text-yellow-300 font-bold">&apos;cat challenge.txt&apos;</span> to begin the cipher hunt.
            </p>
            <p className="text-gray-500 text-[10px]">Type &apos;help&apos; for all operative commands.</p>
          </div>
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
    const arg = parts.slice(1).join(' ').trim();

    let output: React.ReactNode;

    switch (root) {
      case 'help':
        output = (
          <div className="space-y-1.5 text-xs font-mono-cyber">
            <p className="text-cyber-cyan font-bold mb-1">OPERATIVE COMMAND REFERENCE:</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-gray-300 text-[11px]">
              <p><span className="text-cyber-green font-bold">ls</span> - List files in current directory</p>
              <p><span className="text-cyber-green font-bold">cat &lt;file&gt;</span> - Read file contents (e.g. challenge.txt)</p>
              <p><span className="text-cyber-magenta font-bold">decode &lt;str&gt;</span> - Base64 cipher decoder utility</p>
              <p><span className="text-yellow-400 font-bold">unlock &lt;pass&gt;</span> - Attempt vault unlock with secret key</p>
              <p><span className="text-cyber-cyan font-bold">whoami</span> - Display candidate identity &amp; clearance</p>
              <p><span className="text-cyber-cyan font-bold">nmap</span> - Run port scan against TUN-SEC-01</p>
              <p><span className="text-cyber-cyan font-bold">skills</span> - Dump red/blue technical competencies</p>
              <p><span className="text-cyber-cyan font-bold">projects</span> - Query verified GitHub repositories</p>
              <p><span className="text-cyber-purple font-bold">download-cv</span> - Download official curriculum vitae (PDF)</p>
              <p><span className="text-gray-400 font-bold">clear</span> - Clear terminal buffer</p>
              <p><span className="text-red-400 font-bold">exit</span> - Close terminal console</p>
            </div>
          </div>
        );
        break;

      case 'ls':
      case 'dir':
        output = (
          <div className="text-xs font-mono-cyber space-y-1 text-gray-300">
            <p className="text-gray-500 text-[10px]">drwxr-xr-x  4 operative operative 4096 Nov 27 05:00 .</p>
            <p className="text-gray-500 text-[10px]">drwxr-xr-x  2 operative operative 4096 Nov 27 05:00 ..</p>
            <p><span className="text-cyber-cyan">-rw-r--r--</span>  1 operative operative  184 Nov 27 05:00 <span className="text-yellow-300 font-bold">challenge.txt</span></p>
            <p><span className="text-cyber-cyan">-rw-r--r--</span>  1 operative operative  256 Nov 27 05:00 <span className="text-cyber-magenta font-bold">flag.txt.vault</span></p>
            <p><span className="text-cyber-cyan">-rwxr-xr-x</span>  1 operative operative  512 Nov 27 05:00 <span className="text-cyber-green font-bold">decoder_tool.py</span></p>
          </div>
        );
        break;

      case 'cat':
        if (!arg) {
          output = <p className="text-xs text-red-400">usage: cat &lt;filename&gt; (try &apos;cat challenge.txt&apos;)</p>;
        } else if (arg === 'challenge.txt' || arg === 'hint.txt' || arg === 'hint') {
          output = (
            <div className="p-3 rounded bg-[#070e28] border border-cyber-cyan/30 text-xs font-mono-cyber space-y-2">
              <p className="text-cyber-cyan font-bold">[🔐 MISSION 01: CIPHER CHALLENGE]</p>
              <p className="text-gray-300 text-[11px] leading-relaxed">
                The master flag is locked inside an AES-256 encrypted vault (<span className="text-cyber-magenta font-bold">flag.txt.vault</span>).
              </p>
              <div className="p-2 rounded bg-black/60 border border-white/10 space-y-1 text-[11px]">
                <p className="text-yellow-400 font-bold">INVESTIGATION CLUE:</p>
                <p className="text-gray-300">
                  Intercepted Base64 authorization token: <span className="text-cyber-green font-bold select-all bg-emerald-950/60 px-1 py-0.5 rounded border border-emerald-500/40">c2VjdXJpbmV0cw==</span>
                </p>
                <p className="text-gray-400 text-[10px]">
                  Hint: The token reveals the name of Achref&apos;s university cybersecurity &amp; CTF club at TEK-UP.
                </p>
              </div>
              <p className="text-[11px] text-gray-300">
                Run <span className="text-cyber-green font-bold">decode c2VjdXJpbmV0cw==</span> then authenticate with <span className="text-cyber-magenta font-bold">unlock &lt;passphrase&gt;</span>.
              </p>
            </div>
          );
        } else if (arg === 'flag.txt' || arg === 'flag.txt.vault') {
          if (isUnlocked) {
            output = (
              <div className="p-3 rounded bg-emerald-950/80 border border-emerald-500/60 text-xs font-mono-cyber space-y-1">
                <p className="text-emerald-400 font-bold">[+] VAULT UNLOCKED // CAPTURED FLAG:</p>
                <p className="text-sm font-bold text-yellow-300 bg-black/60 p-2 rounded border border-yellow-500/40 tracking-wider">
                  FLAG&#123;4chr3f_w4zuh_p3nt35t_c7f_w1nn3r_2026&#125;
                </p>
              </div>
            );
          } else {
            cyberSound.playWarning();
            output = (
              <div className="p-2.5 rounded bg-red-950/60 border border-red-500/40 text-xs font-mono-cyber space-y-1">
                <p className="text-red-400 font-bold flex items-center space-x-1.5">
                  <Lock className="w-3.5 h-3.5 text-red-400" />
                  <span>[!] ACCESS DENIED: flag.txt is encrypted!</span>
                </p>
                <p className="text-gray-300 text-[11px]">
                  Status: LOCKED (AES-256). Read <span className="text-cyber-cyan font-bold">&apos;cat challenge.txt&apos;</span> to solve the cipher and unlock the vault.
                </p>
              </div>
            );
          }
        } else if (arg === 'decoder_tool.py') {
          output = (
            <div className="text-xs font-mono-cyber text-gray-300 space-y-1 bg-black/50 p-2 rounded">
              <p className="text-gray-500"># Python tool wrapper</p>
              <p className="text-cyber-green">def decode(token): return base64.b64decode(token).decode()</p>
              <p className="text-gray-400 text-[10px]">Use the built-in shell command: decode &lt;base64_string&gt;</p>
            </div>
          );
        } else {
          output = <p className="text-xs text-red-400 font-mono-cyber">cat: {arg}: No such file. Type &apos;ls&apos; for available files.</p>;
        }
        break;

      case 'decode':
      case 'base64':
        if (!arg) {
          output = <p className="text-xs text-red-400 font-mono-cyber">usage: decode &lt;base64_string&gt; (e.g. decode c2VjdXJpbmV0cw==)</p>;
        } else {
          try {
            const decoded = atob(arg.replace(/"/g, ''));
            cyberSound.playChirp();
            output = (
              <div className="p-2.5 rounded bg-[#071329] border border-cyber-cyan/30 text-xs font-mono-cyber space-y-1">
                <p className="text-cyber-cyan font-bold">[+] BASE64 DECODED SUCCESSFULLY:</p>
                <p className="text-white">
                  Payload: <span className="text-yellow-300 font-bold bg-black/60 px-1.5 py-0.5 rounded border border-yellow-500/30">&apos;{decoded}&apos;</span>
                </p>
                <p className="text-emerald-400 text-[10px]">
                  Next step: Authenticate using <span className="text-cyber-magenta font-bold">unlock {decoded}</span> to decrypt the vault!
                </p>
              </div>
            );
          } catch {
            cyberSound.playWarning();
            output = <p className="text-xs text-red-400 font-mono-cyber">[-] DECODE ERROR: Input is not valid Base64 string.</p>;
          }
        }
        break;

      case 'unlock':
      case 'auth':
        const cleanArg = arg.toLowerCase().replace(/['"]/g, '');
        if (!cleanArg) {
          output = <p className="text-xs text-red-400 font-mono-cyber">usage: unlock &lt;passphrase&gt;</p>;
        } else if (cleanArg === 'securinets' || cleanArg === 'securinets-tekup' || cleanArg === 'securinetstekup') {
          setIsUnlocked(true);
          cyberSound.playAccessGranted();
          confetti({
            particleCount: 100,
            spread: 80,
            origin: { y: 0.6 },
            colors: ['#00f3ff', '#ff007f', '#9d4edd', '#00ff66']
          });
          output = (
            <div className="p-3.5 rounded bg-emerald-950/80 border border-emerald-500/60 text-xs font-mono-cyber space-y-2">
              <div className="flex items-center space-x-2 text-emerald-400 font-bold">
                <Unlock className="w-4 h-4 text-emerald-400 animate-bounce" />
                <span>[+] PASSPHRASE ACCEPTED: &apos;securinets&apos; // VAULT DECRYPTED</span>
              </div>
              <p className="text-gray-300 text-[11px]">
                PBKDF2 SHA-256 verification: <span className="text-emerald-400 font-bold">VALID</span>. Extracting flag:
              </p>
              <div className="p-2.5 rounded bg-black/70 border border-yellow-500/50 text-sm font-extrabold text-yellow-300 tracking-widest select-all">
                FLAG&#123;4chr3f_w4zuh_p3nt35t_c7f_w1nn3r_2026&#125;
              </div>
              <p className="text-gray-400 text-[10px]">
                Congratulations! You successfully reversed the cipher and demonstrated practical analysis skills.
              </p>
            </div>
          );
        } else {
          cyberSound.playWarning();
          output = (
            <div className="p-2.5 rounded bg-red-950/50 border border-red-500/40 text-xs font-mono-cyber space-y-1">
              <p className="text-red-400 font-bold">[-] AUTHENTICATION FAILED: Invalid passphrase.</p>
              <p className="text-gray-400 text-[10px]">
                Hint: Read &apos;cat challenge.txt&apos; and decode the Base64 token with &apos;decode c2VjdXJpbmV0cw==&apos;.
              </p>
            </div>
          );
        }
        break;

      case 'whoami':
        output = (
          <div className="text-xs font-mono-cyber space-y-1 text-gray-300">
            <p className="text-cyber-cyan font-bold">{PERSONAL_INFO.name}</p>
            <p><span className="text-gray-500">Headline:</span> {PERSONAL_INFO.title}</p>
            <p><span className="text-gray-500">Degree:</span> {PERSONAL_INFO.degree}</p>
            <p><span className="text-gray-500">Internship:</span> {PERSONAL_INFO.internship} (Layered Web Security &amp; BunkerWeb WAF)</p>
            <p><span className="text-gray-500">Certifications:</span> eJPT (INE Security, 2026) | eWPT (INE Security, 2026)</p>
          </div>
        );
        break;

      case 'nmap':
        output = (
          <div className="text-xs font-mono-cyber space-y-1 text-gray-300">
            <p className="text-cyber-cyan font-bold">Starting Nmap 7.94 ( https://nmap.org )</p>
            <p>Nmap scan report for TUN-SEC-01 (10.0.0.1)</p>
            <div className="pt-1 text-[11px]">
              <p className="text-gray-500 font-bold">PORT     STATE SERVICE       VERSION</p>
              <p><span className="text-cyber-green font-bold">22/tcp   open</span>  ssh           OpenSSH 9.6p1 (Ed25519 Key-Only)</p>
              <p><span className="text-cyber-green font-bold">80/tcp   open</span>  http          BunkerWeb WAF (ModSecurity CRS 942100)</p>
              <p><span className="text-cyber-green font-bold">443/tcp  open</span>  ssl/https     Nginx Reverse Proxy (TLS 1.3 Strict)</p>
              <p><span className="text-cyber-green font-bold">5601/tcp open</span>  kibana/wazuh  Wazuh Dashboard 4.14</p>
            </div>
            <p className="text-emerald-400 font-bold pt-1">0 vulnerabilities exposed. Hardened state confirmed.</p>
          </div>
        );
        break;

      case 'projects':
        output = (
          <div className="space-y-1 text-xs font-mono-cyber">
            <p className="text-cyber-cyan font-bold">PUBLIC SECURITY REPOSITORIES:</p>
            {PROJECTS.filter(p => p.repoUrl).map((p, i) => (
              <p key={i} className="text-gray-300">
                <span className="text-cyber-magenta font-bold">[{i + 1}]</span> <span className="text-white font-bold">{p.title}</span> — <a href={p.repoUrl} target="_blank" rel="noopener noreferrer" className="text-cyber-cyan hover:underline">{p.repoUrl}</a>
              </p>
            ))}
          </div>
        );
        break;

      case 'skills':
        output = (
          <div className="space-y-1 text-xs font-mono-cyber text-gray-300">
            <p><span className="text-cyber-cyan font-bold">Blue Team &amp; SIEM:</span> Wazuh, OpenSearch, auditd, Syslog, FIM, MITRE ATT&CK</p>
            <p><span className="text-cyber-magenta font-bold">Security Tools:</span> BunkerWeb, ModSecurity, OWASP CRS, Burp Suite, Nmap, Metasploit, Hydra</p>
            <p><span className="text-cyber-blue font-bold">Networking:</span> TCP/IP, DNS, HTTP/S, SSH, FTP, NAT, VLANs, routing &amp; switching, firewalls</p>
            <p><span className="text-cyber-purple font-bold">Scripting &amp; Platforms:</span> Python, Bash, n8n, Linux, Windows, Docker, Git/GitHub, AWS</p>
          </div>
        );
        break;

      case 'download-cv':
      case 'cv':
        const link = document.createElement('a');
        link.href = PERSONAL_INFO.cvFile;
        link.download = 'Achref_Saidani_CV.pdf';
        link.click();
        output = (
          <div className="text-xs text-cyber-green font-mono-cyber font-bold">
            [+] Initiating CV download: Achref_Saidani_CV.pdf
          </div>
        );
        break;

      case 'contact':
        output = (
          <div className="space-y-1 text-xs font-mono-cyber text-gray-300">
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
          <p className="text-xs text-red-400 font-mono-cyber">
            command not found: {trimmed}. Type <span className="text-cyber-cyan font-bold">&apos;help&apos;</span> or &apos;cat challenge.txt&apos;.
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
            <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
              isUnlocked ? 'bg-emerald-950 text-emerald-400 border border-emerald-500/40' : 'bg-yellow-950 text-yellow-400 border border-yellow-500/40'
            }`}>
              {isUnlocked ? 'FLAG: CAPTURED' : 'CTF: LOCKED'}
            </span>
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
            placeholder="type 'help', 'ls', 'cat challenge.txt', 'decode', 'unlock'..."
            className="flex-1 bg-transparent text-white focus:outline-none placeholder-gray-600 font-mono-cyber caret-cyber-cyan"
            autoFocus
          />
        </div>
      </div>
    </div>
  );
};
