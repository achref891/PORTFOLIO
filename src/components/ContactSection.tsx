import React, { useState } from 'react';
import { 
  Mail, 
  Send, 
  Github, 
  Linkedin, 
  Terminal, 
  Phone, 
  CheckCircle2, 
  AlertCircle,
  Radio,
  Download
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { cyberSound } from '../utils/cyberSound';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [pingOutput, setPingOutput] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      cyberSound.playWarning();
      setStatus('error');
      return;
    }
    setStatus('submitting');
    cyberSound.playKeyClick();

    // Simulate secure transmission
    setTimeout(() => {
      cyberSound.playAccessGranted();
      setStatus('success');
      const mailtoUrl = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(formData.subject || 'Cybersecurity Inquiry from ' + formData.name)}&body=${encodeURIComponent(formData.message + '\n\nFrom: ' + formData.name + ' (' + formData.email + ')')}`;
      window.open(mailtoUrl, '_blank');
    }, 1000);
  };

  const runPing = () => {
    cyberSound.playChirp();
    setPingOutput('PING operative.achref.sec (127.0.0.1): 56 data bytes\n64 bytes from 127.0.0.1: icmp_seq=0 ttl=64 time=0.042 ms\n64 bytes from 127.0.0.1: icmp_seq=1 ttl=64 time=0.038 ms\n--- operative.achref.sec ping statistics ---\n2 packets transmitted, 2 packets received, 0.0% packet loss\nSTATUS: REACHABLE // READY TO ENGAGE');
  };

  const downloadCV = () => {
    cyberSound.playAccessGranted();
    const link = document.createElement('a');
    link.href = PERSONAL_INFO.cvFile;
    link.download = 'Achref_Saidani_CV.pdf';
    link.click();
  };

  return (
    <section id="contact" className="py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex items-center space-x-3 mb-8">
          <div className="p-1.5 rounded bg-cyber-card border border-cyber-cyan/30 text-cyber-cyan">
            <Mail className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs font-mono-cyber text-cyber-cyan tracking-widest uppercase">07 // Comms Channel</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Let&apos;s Build &amp; Secure Something</h2>
          </div>
        </div>

        {/* Contact Dashboard Grid matching Reference "Contact" Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Coordinates & Ping Console (lg:col-span-5) */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="cyber-panel rounded-xl p-6 border border-cyber-cyan/30 shadow-cyber-card space-y-5">
              <h3 className="text-base font-bold text-white font-mono-cyber flex items-center space-x-2">
                <Radio className="w-4 h-4 text-cyber-cyan animate-pulse" />
                <span>DIRECT REACHABILITY</span>
              </h3>

              <p className="text-xs text-gray-300 leading-relaxed font-sans">
                Open to penetration testing engagements, security engineering internships, SOC detection projects, and technical collaborations.
              </p>

              {/* Direct coordinates list */}
              <div className="space-y-3 font-mono-cyber text-xs">
                
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="p-3 rounded-lg bg-[#070c22] border border-cyber-cyan/20 flex items-center space-x-3 hover:border-cyber-cyan transition-colors group block"
                >
                  <Mail className="w-4 h-4 text-cyber-cyan group-hover:animate-bounce" />
                  <div className="truncate">
                    <span className="text-[10px] text-gray-500 block uppercase">Primary Encrypted Email</span>
                    <span className="text-white group-hover:text-cyber-cyan transition-colors truncate block font-bold">
                      {PERSONAL_INFO.email}
                    </span>
                  </div>
                </a>

                <a
                  href={`tel:${PERSONAL_INFO.phone.replace(/\s+/g, '')}`}
                  className="p-3 rounded-lg bg-[#070c22] border border-cyber-green/20 flex items-center space-x-3 hover:border-cyber-green transition-colors group block"
                >
                  <Phone className="w-4 h-4 text-cyber-green" />
                  <div>
                    <span className="text-[10px] text-gray-500 block uppercase">Direct Mobile Line</span>
                    <span className="text-white group-hover:text-cyber-green transition-colors font-bold">
                      {PERSONAL_INFO.phone}
                    </span>
                  </div>
                </a>

                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-lg bg-[#070c22] border border-cyber-cyan/20 flex items-center space-x-3 hover:border-cyber-cyan transition-colors group block"
                >
                  <Linkedin className="w-4 h-4 text-cyber-cyan" />
                  <div>
                    <span className="text-[10px] text-gray-500 block uppercase">LinkedIn Network</span>
                    <span className="text-white group-hover:text-cyber-cyan transition-colors font-bold">
                      linkedin.com/in/saidani-achref
                    </span>
                  </div>
                </a>

                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-lg bg-[#070c22] border border-cyber-cyan/20 flex items-center space-x-3 hover:border-cyber-cyan transition-colors group block"
                >
                  <Github className="w-4 h-4 text-cyber-magenta" />
                  <div>
                    <span className="text-[10px] text-gray-500 block uppercase">Public Repositories</span>
                    <span className="text-white group-hover:text-cyber-cyan transition-colors font-bold">
                      github.com/achref891
                    </span>
                  </div>
                </a>

                <button
                  onClick={downloadCV}
                  className="w-full p-3 rounded-lg bg-[#0a1533] border border-cyber-magenta/40 flex items-center justify-between hover:bg-cyber-magenta/15 hover:border-cyber-magenta transition-all text-cyber-magenta font-bold"
                >
                  <span className="flex items-center space-x-2">
                    <Download className="w-4 h-4" />
                    <span>Download Official CV (PDF)</span>
                  </span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-cyber-magenta/20">36 KB</span>
                </button>

              </div>
            </div>

            {/* Interactive Terminal Ping Diagnostic Box */}
            <div className="cyber-panel rounded-xl p-4 border border-cyber-cyan/20 shadow-cyber-card font-mono-cyber text-xs">
              <div className="flex items-center justify-between pb-2 mb-2 border-b border-cyber-cyan/15 text-gray-400 text-[11px]">
                <div className="flex items-center space-x-2">
                  <Terminal className="w-3.5 h-3.5 text-cyber-cyan" />
                  <span className="text-cyber-cyan font-bold">$ ping operative.sec</span>
                </div>
                <button
                  onClick={runPing}
                  className="text-cyber-cyan text-[10px] hover:underline uppercase"
                >
                  [Run Ping]
                </button>
              </div>

              <div className="bg-[#03050f] rounded p-2.5 text-[11px] text-gray-300 whitespace-pre-line leading-relaxed min-h-[70px]">
                {pingOutput || '$ ping operative.sec\nConnecting to TUN-SEC-01 node...\nStatus: REACHABLE (0% packet loss)\nClick [Run Ping] to verify route.'}
              </div>
            </div>

          </div>

          {/* Right Contact Form (lg:col-span-7) */}
          <div className="lg:col-span-7 cyber-panel rounded-xl p-6 sm:p-8 border border-cyber-cyan/30 shadow-cyber-card">
            
            <div className="flex items-center justify-between pb-3 mb-6 border-b border-cyber-cyan/15 text-xs font-mono-cyber">
              <span className="text-cyber-cyan font-bold uppercase">SECURE TRANSMISSION FORM</span>
              <span className="text-gray-400">ENCRYPTION: AES-256</span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 font-mono-cyber text-xs">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-400 uppercase text-[10px] mb-1">Your Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Alex Vance"
                    className="w-full px-3 py-2.5 rounded bg-[#060a1e] border border-cyber-cyan/20 text-white placeholder-gray-600 focus:outline-none focus:border-cyber-cyan focus:shadow-[0_0_10px_rgba(0,243,255,0.2)]"
                  />
                </div>

                <div>
                  <label className="block text-gray-400 uppercase text-[10px] mb-1">Your Email *</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="e.g. alex@security.com"
                    className="w-full px-3 py-2.5 rounded bg-[#060a1e] border border-cyber-cyan/20 text-white placeholder-gray-600 focus:outline-none focus:border-cyber-cyan focus:shadow-[0_0_10px_rgba(0,243,255,0.2)]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-400 uppercase text-[10px] mb-1">Subject / Engagement Type</label>
                <input
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="e.g. Penetration Testing / Engineering Role / Collaboration"
                  className="w-full px-3 py-2.5 rounded bg-[#060a1e] border border-cyber-cyan/20 text-white placeholder-gray-600 focus:outline-none focus:border-cyber-cyan focus:shadow-[0_0_10px_rgba(0,243,255,0.2)]"
                />
              </div>

              <div>
                <label className="block text-gray-400 uppercase text-[10px] mb-1">Message Content *</label>
                <textarea
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Specify scope, opportunity, or research collaboration details..."
                  className="w-full px-3 py-2.5 rounded bg-[#060a1e] border border-cyber-cyan/20 text-white placeholder-gray-600 focus:outline-none focus:border-cyber-cyan focus:shadow-[0_0_10px_rgba(0,243,255,0.2)] resize-none"
                />
              </div>

              {/* Status Banner */}
              {status === 'success' && (
                <div className="p-3 rounded bg-emerald-950/80 border border-emerald-500/50 text-emerald-400 text-xs flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Transmission initiated! Email client invoked with encrypted payload.</span>
                </div>
              )}

              {status === 'error' && (
                <div className="p-3 rounded bg-red-950/80 border border-red-500/50 text-red-400 text-xs flex items-center space-x-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>Please fill out all mandatory fields before transmission.</span>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="w-full py-3 rounded bg-cyber-cyan text-black font-bold uppercase tracking-wider text-xs flex items-center justify-center space-x-2 hover:bg-cyan-300 hover:shadow-neon-cyan transition-all transform active:scale-95 disabled:opacity-50"
              >
                <Send className="w-4 h-4" />
                <span>{status === 'submitting' ? 'Encrypting & Dispatching...' : 'Dispatch Message (Kirim Pesan)'}</span>
              </button>

            </form>

          </div>

        </div>

      </div>
    </section>
  );
};
