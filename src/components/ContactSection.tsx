import React, { useState } from 'react';
import { 
  Mail, 
  Send, 
  Linkedin, 
  Github, 
  CheckCircle2, 
  AlertCircle,
  Clock,
  MapPin,
  ExternalLink
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus('error');
      return;
    }
    setStatus('submitting');

    setTimeout(() => {
      setStatus('success');
      const subjectLine = formData.subject || `Inquiry from ${formData.name}`;
      const bodyContent = `${formData.message}\n\n---\nFrom: ${formData.name}\nEmail: ${formData.email}`;
      const mailtoUrl = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(subjectLine)}&body=${encodeURIComponent(bodyContent)}`;
      window.location.href = mailtoUrl;
    }, 600);
  };

  return (
    <section id="contact" className="py-16 lg:py-20 relative font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex items-center space-x-3 mb-10">
          <div className="p-2 rounded-lg bg-cyan-950/60 border border-cyan-500/30 text-cyan-400">
            <Mail className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs font-mono text-cyan-400 tracking-wider uppercase">07 // Connect</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Get In Touch</h2>
          </div>
        </div>

        {/* 2-Column Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Direct Coordinates (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="rounded-2xl bg-[#080d24] border border-cyan-500/25 p-6 sm:p-8 space-y-6 shadow-xl shadow-black/40">
              <div className="space-y-2">
                <h3 className="text-lg font-bold text-white">
                  Let&apos;s Connect
                </h3>
                <p className="text-sm text-gray-300 leading-relaxed">
                  I am actively seeking cybersecurity internships and junior positions in penetration testing, security engineering, or SOC detection. Feel free to reach out directly via email or LinkedIn.
                </p>
              </div>

              {/* Priority Contact Channels: Email & LinkedIn */}
              <div className="space-y-3 font-mono text-xs">
                
                {/* Primary: Email */}
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="p-4 rounded-xl bg-[#040817] border border-cyan-500/30 hover:border-cyan-400 flex items-start space-x-3.5 transition-all group block shadow-sm focus:outline-none focus:ring-2 focus:ring-cyan-400"
                  aria-label={`Send email to ${PERSONAL_INFO.email}`}
                >
                  <div className="p-2 rounded-lg bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 group-hover:bg-cyan-400 group-hover:text-black transition-colors shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="truncate">
                    <span className="text-[10px] uppercase font-semibold text-gray-400 block mb-0.5">Primary Email</span>
                    <span className="text-white group-hover:text-cyan-400 transition-colors font-bold text-sm truncate block">
                      {PERSONAL_INFO.email}
                    </span>
                  </div>
                </a>

                {/* Primary: LinkedIn */}
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-xl bg-[#040817] border border-cyan-500/30 hover:border-cyan-400 flex items-start space-x-3.5 transition-all group block shadow-sm focus:outline-none focus:ring-2 focus:ring-cyan-400"
                  aria-label="Connect on LinkedIn (opens in new window)"
                >
                  <div className="p-2 rounded-lg bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 group-hover:bg-cyan-400 group-hover:text-black transition-colors shrink-0">
                    <Linkedin className="w-4 h-4" />
                  </div>
                  <div className="truncate">
                    <span className="text-[10px] uppercase font-semibold text-gray-400 block mb-0.5">Professional Network</span>
                    <span className="text-white group-hover:text-cyan-400 transition-colors font-bold text-sm truncate block">
                      linkedin.com/in/saidani-achref
                    </span>
                  </div>
                </a>

                {/* Secondary: GitHub */}
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-xl bg-[#040817] border border-white/10 hover:border-cyan-500/30 flex items-start space-x-3.5 transition-all group block focus:outline-none focus:ring-2 focus:ring-cyan-400"
                  aria-label="View GitHub Profile (opens in new window)"
                >
                  <div className="p-2 rounded-lg bg-white/5 border border-white/10 text-gray-400 group-hover:text-cyan-400 transition-colors shrink-0">
                    <Github className="w-4 h-4" />
                  </div>
                  <div className="truncate">
                    <span className="text-[10px] uppercase font-semibold text-gray-400 block mb-0.5">GitHub Repositories</span>
                    <span className="text-gray-300 group-hover:text-white transition-colors font-medium text-xs truncate block">
                      github.com/achref891
                    </span>
                  </div>
                </a>

              </div>

              {/* Availability & Location metadata */}
              <div className="pt-4 border-t border-white/10 space-y-2 text-xs text-gray-400">
                <div className="flex items-center space-x-2">
                  <MapPin className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                  <span>Location: <strong className="text-gray-200">{PERSONAL_INFO.location}</strong></span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                  <span>Availability: Open to upcoming internship &amp; junior opportunities</span>
                </div>
              </div>

            </div>

          </div>

          {/* Right Column: Direct Message Form (7 cols) */}
          <div className="lg:col-span-7 rounded-2xl bg-[#080d24] border border-cyan-500/25 p-6 sm:p-8 shadow-xl shadow-black/40">
            
            <div className="pb-4 mb-6 border-b border-white/10">
              <h3 className="text-base font-bold text-white uppercase tracking-wider font-mono">
                Send a Message
              </h3>
              <p className="text-xs text-gray-400 font-sans mt-1">
                Fill out the form below to initiate communication directly via your preferred email client.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs font-sans">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-gray-300 font-medium mb-1.5">
                    Your Name <span className="text-cyan-400">*</span>
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Jane Doe"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#040816] border border-white/15 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-gray-300 font-medium mb-1.5">
                    Your Email <span className="text-cyan-400">*</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="e.g. jane@company.com"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#040816] border border-white/15 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-gray-300 font-medium mb-1.5">
                  Subject / Opportunity Type
                </label>
                <input
                  id="subject"
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="e.g. Cybersecurity Internship / Junior Role / Research"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#040816] border border-white/15 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-colors"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-gray-300 font-medium mb-1.5">
                  Message Content <span className="text-cyan-400">*</span>
                </label>
                <textarea
                  id="message"
                  rows={5}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Please describe the position, project scope, or opportunity..."
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#040816] border border-white/15 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-colors resize-none"
                />
              </div>

              {/* Status Feedback */}
              {status === 'success' && (
                <div className="p-3.5 rounded-lg bg-emerald-950/80 border border-emerald-500/50 text-emerald-300 text-xs flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" />
                  <span>Opening your email client with your message prepared. Thank you!</span>
                </div>
              )}

              {status === 'error' && (
                <div className="p-3.5 rounded-lg bg-red-950/80 border border-red-500/50 text-red-300 text-xs flex items-center space-x-2">
                  <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
                  <span>Please fill out all mandatory fields before sending.</span>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="w-full py-3 rounded-lg bg-cyan-400 text-black font-semibold uppercase tracking-wider text-xs flex items-center justify-center space-x-2 hover:bg-cyan-300 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-all shadow-md shadow-cyan-950/40 disabled:opacity-50"
              >
                <Send className="w-4 h-4" />
                <span>{status === 'submitting' ? 'Preparing Email...' : 'Send Message via Email'}</span>
              </button>

            </form>

          </div>

        </div>

      </div>
    </section>
  );
};
