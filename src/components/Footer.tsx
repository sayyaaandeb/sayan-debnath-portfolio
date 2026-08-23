import { PERSONAL_INFO } from '../data/portfolioData';
import { 
  GraduationCap, 
  Linkedin, 
  Github, 
  Mail, 
  Sparkles, 
  Heart, 
  ArrowUp,
  Code2,
  TrendingUp,
  Crown
} from 'lucide-react';

interface FooterProps {
  onOpenResume: () => void;
  onOpenContact: () => void;
}

export default function Footer({ onOpenResume, onOpenContact }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/10 pt-16 pb-12 relative overflow-hidden text-white/50 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Top Footer Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Brand Col */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center text-white font-bold text-sm">
                SD
              </div>
              <div>
                <h3 className="font-light text-base text-white">
                  Sayan Debnath
                </h3>
                <p className="text-[11px] text-pink-300 flex items-center gap-1 font-light">
                  <GraduationCap className="w-3 h-3" />
                  BCA 2nd Year • SVU Barrackpore
                </p>
              </div>
            </div>

            <p className="text-xs text-white/50 max-w-sm leading-relaxed font-light">
              "A young developer today, a technology + finance leader tomorrow." Developing software engineering fundamentals with a strategic horizon toward finance & leadership.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-bold uppercase tracking-widest text-white/80">
              Navigation
            </p>
            <div className="grid grid-cols-2 gap-2 text-xs font-light">
              <a href="#hero" className="hover:text-white transition-colors">Home</a>
              <a href="#about" className="hover:text-white transition-colors">About</a>
              <a href="#skills" className="hover:text-white transition-colors">Skills</a>
              <a href="#roadmap" className="hover:text-white transition-colors">Roadmap</a>
              <a href="#projects" className="hover:text-white transition-colors">Projects</a>
              <a href="#education" className="hover:text-white transition-colors">Education</a>
              <a href="#vision" className="hover:text-white transition-colors">Career Vision</a>
              <a href="#contact" className="hover:text-white transition-colors">Contact</a>
            </div>
          </div>

          {/* Professional Connect */}
          <div className="md:col-span-4 space-y-3">
            <p className="text-xs font-bold uppercase tracking-widest text-white/80">
              Connect & Credentials
            </p>
            <div className="flex flex-wrap gap-2">
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10 transition-all text-xs font-light"
              >
                <Linkedin className="w-3.5 h-3.5" />
                <span>LinkedIn</span>
              </a>

              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10 transition-all text-xs font-light"
              >
                <Github className="w-3.5 h-3.5" />
                <span>GitHub</span>
              </a>

              <button
                onClick={onOpenResume}
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-all text-xs font-semibold uppercase tracking-wider"
              >
                <span>Resume PDF</span>
              </button>
            </div>

            <p className="text-[11px] text-white/40 pt-1 font-light">
              Email: <a href={`mailto:${PERSONAL_INFO.email}`} className="text-pink-300 hover:underline">{PERSONAL_INFO.email}</a>
            </p>
          </div>

        </div>

        {/* Bottom Copyright & Back to Top */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-white/40 font-light">
          <div>
            © {new Date().getFullYear()} Sayan Debnath. Built with precision for Swami Vivekanand University (SVU), Barrackpore.
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10 transition-colors uppercase tracking-wider text-[10px] font-semibold"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
}
