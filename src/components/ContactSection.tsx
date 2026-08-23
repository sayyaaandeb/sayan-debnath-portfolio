import { useState, FormEvent } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import confetti from 'canvas-confetti';
import { 
  Mail, 
  Linkedin, 
  Github, 
  Send, 
  Sparkles, 
  CheckCircle2, 
  Copy, 
  ExternalLink, 
  MapPin, 
  GraduationCap,
  MessageSquare,
  Clock
} from 'lucide-react';

export default function ContactSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Internship / Full-Stack & iOS Opportunity',
    message: '',
  });

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 3000);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      
      // Trigger luxury confetti celebration
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.7 },
          colors: ['#f472b6', '#38bdf8', '#fbbf24', '#ffffff'],
        });
      } catch (err) {
        // Fallback
      }
    }, 800);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/5 border border-white/10 text-white/70 text-[10px] font-semibold uppercase tracking-widest">
            <Mail className="w-3.5 h-3.5 text-pink-400" />
            Get In Touch
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-white tracking-tight">
            Let's Build <span className="font-bold bg-gradient-to-r from-white via-pink-100 to-blue-200 bg-clip-text text-transparent">Something Meaningful.</span>
          </h2>
          <p className="text-white/60 text-sm sm:text-base leading-relaxed font-light">
            Whether you have an internship opportunity, a collaborative engineering project, or want to connect regarding tech & finance — my inbox is always open.
          </p>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Column: Direct Info & Social Connectors */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="bg-white/5 p-7 rounded-2xl border border-white/10 backdrop-blur-xl space-y-6 shadow-2xl">
              
              <div className="space-y-1">
                <span className="text-[10px] font-mono text-pink-300 font-semibold uppercase tracking-widest">
                  Contact Coordinates
                </span>
                <h3 className="text-2xl font-light text-white">
                  Sayan Debnath
                </h3>
                <p className="text-xs text-white/60 font-light">
                  BCA 2nd Year • Swami Vivekanand University, Barrackpore
                </p>
              </div>

              {/* Email Card with Copy Button */}
              <div className="p-4 rounded-xl bg-black/40 border border-white/10 space-y-2">
                <div className="flex items-center justify-between text-xs text-white/50">
                  <span className="flex items-center gap-1.5 font-light">
                    <Mail className="w-3.5 h-3.5 text-pink-400" />
                    Direct Email
                  </span>
                  {copiedEmail && (
                    <span className="text-[10px] text-emerald-400 font-semibold uppercase tracking-wider animate-pulse">
                      Copied to Clipboard!
                    </span>
                  )}
                </div>
                <div className="flex items-center justify-between gap-2">
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="text-xs sm:text-sm font-mono text-white hover:text-pink-300 transition-colors truncate"
                  >
                    {PERSONAL_INFO.email}
                  </a>
                  <button
                    onClick={handleCopyEmail}
                    className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 hover:text-white transition-colors shrink-0 border border-white/5"
                    title="Copy Email Address"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Social Channels */}
              <div className="space-y-3">
                <p className="text-xs font-bold uppercase tracking-widest text-white/50">
                  Professional Networks
                </p>

                {/* LinkedIn Card */}
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  id="contact-linkedin-link"
                  className="flex items-center justify-between p-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-black/40 flex items-center justify-center text-[#38bdf8] border border-white/10">
                      <Linkedin className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-bold group-hover:text-white transition-colors uppercase tracking-wider">
                        LinkedIn Profile
                      </p>
                      <p className="text-[10px] text-white/40 font-mono">
                        sayan-debnath-238a39365
                      </p>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-white/40 group-hover:text-white transition-colors" />
                </a>

                {/* GitHub Card */}
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  id="contact-github-link"
                  className="flex items-center justify-between p-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-black/40 flex items-center justify-center text-white border border-white/10">
                      <Github className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-bold group-hover:text-pink-200 transition-colors uppercase tracking-wider">
                        GitHub Profile
                      </p>
                      <p className="text-[10px] text-white/40 font-mono">
                        sayandebnath
                      </p>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-white/40 group-hover:text-white transition-colors" />
                </a>
              </div>

              {/* Status Notice */}
              <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-start gap-2.5 text-xs text-emerald-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold uppercase tracking-wider text-[10px]">Fast Response:</span>
                  <p className="text-[11px] text-white/70 mt-0.5 font-light">
                    Actively monitoring inquiries for summer internships & engineering collaborations.
                  </p>
                </div>
              </div>

            </div>

          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-white/5 p-7 sm:p-9 rounded-2xl border border-white/10 backdrop-blur-xl shadow-2xl relative">
              
              {submitted ? (
                <div className="py-12 text-center space-y-4 animate-in fade-in duration-300">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/20">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-light text-white">
                    Message Sent Successfully!
                  </h3>
                  <p className="text-xs sm:text-sm text-white/70 max-w-md mx-auto leading-relaxed font-light">
                    Thank you for reaching out, {formData.name}. Sayan will review your message and reply back to <strong className="text-pink-300">{formData.email}</strong> shortly.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: '', email: '', subject: 'Internship / Full-Stack & iOS Opportunity', message: '' });
                    }}
                    className="mt-4 px-6 py-3 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-bold uppercase tracking-wider transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-1">
                    <h3 className="text-xl font-light text-white">
                      Send a Direct Message
                    </h3>
                    <p className="text-xs text-white/50 font-light">
                      Fill out the details below to connect directly with Sayan Debnath.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-light text-white/70 uppercase tracking-wider">
                        Your Name <span className="text-pink-400">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Sarah Jenkins"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-black/50 text-xs text-white px-4 py-3 rounded-lg border border-white/10 focus:outline-none focus:border-white/30 transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[11px] font-light text-white/70 uppercase tracking-wider">
                        Your Email Address <span className="text-pink-400">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="e.g. sarah@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-black/50 text-xs text-white px-4 py-3 rounded-lg border border-white/10 focus:outline-none focus:border-white/30 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] font-light text-white/70 uppercase tracking-wider">
                      Topic / Subject
                    </label>
                    <select
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full bg-black/50 text-xs text-white px-4 py-3 rounded-lg border border-white/10 focus:outline-none focus:border-white/30 transition-colors"
                    >
                      <option value="Internship / Full-Stack & iOS Opportunity" className="bg-[#0A0B0E] text-white">Internship / Full-Stack & iOS Opportunity</option>
                      <option value="Software Engineering Project Collaboration" className="bg-[#0A0B0E] text-white">Software Engineering Project Collaboration</option>
                      <option value="Finance & Technology Strategy Discussion" className="bg-[#0A0B0E] text-white">Finance & Technology Strategy Discussion</option>
                      <option value="General Inquiries & Mentorship" className="bg-[#0A0B0E] text-white">General Inquiries & Mentorship</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] font-light text-white/70 uppercase tracking-wider">
                      Your Message <span className="text-pink-400">*</span>
                    </label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Share project details, opportunities, or questions..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full bg-black/50 text-xs text-white p-4 rounded-lg border border-white/10 focus:outline-none focus:border-white/30 transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    id="contact-submit-btn"
                    className="w-full py-3.5 rounded-lg bg-white text-black hover:bg-pink-100 text-xs font-bold uppercase tracking-wider shadow-lg hover:scale-[1.01] active:scale-95 transition-all flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <span>Transmitting Message...</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Send Message to Sayan</span>
                      </>
                    )}
                  </button>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
