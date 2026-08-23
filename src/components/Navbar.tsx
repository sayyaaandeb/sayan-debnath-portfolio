import { useState, useEffect } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import ProfilePhoto from './ProfilePhoto';
import { Sparkles, Menu, X, FileText, Send, Code, Linkedin, Github, GraduationCap } from 'lucide-react';

interface NavbarProps {
  onOpenResume: () => void;
  onOpenContact: () => void;
}

export default function Navbar({ onOpenResume, onOpenContact }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const sections = ['hero', 'about', 'skills', 'roadmap', 'projects', 'education', 'vision', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#hero' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Roadmap', href: '#roadmap' },
    { label: 'Projects', href: '#projects' },
    { label: 'Education', href: '#education' },
    { label: 'Career Vision', href: '#vision' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header
      id="main-navigation-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'py-3.5 bg-[#0A0B0E]/85 backdrop-blur-xl border-b border-white/5 shadow-2xl shadow-black/80'
          : 'py-5 bg-black/10 backdrop-blur-sm border-b border-white/5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand / Logo */}
        <a
          href="#hero"
          id="nav-brand-logo"
          className="flex items-center gap-3 group focus:outline-none"
        >
          <div className="relative">
            <ProfilePhoto
              size="sm"
              rounded="lg"
              allowUpload={false}
              showBadge={false}
            />
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold tracking-widest uppercase text-white group-hover:text-pink-200 transition-colors">
                Sayan Debnath
              </span>
              <span className="hidden sm:inline-flex items-center gap-1 text-[9px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-white/5 text-pink-300 border border-white/10">
                BCA 2nd Year
              </span>
            </div>
            <span className="text-[10px] text-white/50 tracking-wider flex items-center gap-1">
              <GraduationCap className="w-3 h-3 text-sky-400" />
              SVU Barrackpore
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav id="desktop-nav-menu" className="hidden lg:flex items-center gap-6 px-4 py-2 rounded-full bg-white/[0.03] border border-white/5 backdrop-blur-md">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.replace('#', '');
            return (
              <a
                key={link.label}
                href={link.href}
                id={`nav-link-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                className={`text-[11px] uppercase tracking-[0.2em] font-medium transition-all duration-200 ${
                  isActive
                    ? 'text-white border-b-2 border-pink-500 pb-0.5'
                    : 'text-white/60 hover:text-white'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Right CTA Actions */}
        <div className="hidden sm:flex items-center gap-3">
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            id="nav-linkedin-link"
            className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 hover:text-[#38bdf8] border border-white/10 transition-all duration-200 hover:scale-105"
            title="LinkedIn Profile"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            id="nav-github-link"
            className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10 transition-all duration-200 hover:scale-105"
            title="GitHub Profile"
          >
            <Github className="w-4 h-4" />
          </a>

          <button
            onClick={onOpenResume}
            id="nav-resume-btn"
            className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest px-3.5 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/80 border border-white/10 hover:border-white/20 transition-all duration-200"
          >
            <FileText className="w-3.5 h-3.5 text-amber-300" />
            <span>Resume</span>
          </button>

          <button
            onClick={onOpenContact}
            id="nav-connect-btn"
            className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest px-4 py-2 rounded-lg bg-white text-black hover:bg-pink-100 shadow-md hover:shadow-white/20 active:scale-95 transition-all duration-200"
          >
            <Send className="w-3 h-3 text-black" />
            <span>Connect</span>
          </button>
        </div>

        {/* Mobile Hamburger Toggle */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            onClick={onOpenContact}
            id="mobile-nav-quick-connect"
            className="sm:hidden flex items-center justify-center p-2 rounded-lg bg-pink-500/20 text-pink-300 border border-pink-500/30 text-xs font-medium"
          >
            <Send className="w-4 h-4" />
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            id="mobile-menu-toggle-btn"
            className="p-2 rounded-xl bg-white/5 text-slate-300 hover:text-white border border-white/10 focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div
          id="mobile-menu-drawer"
          className="lg:hidden mt-2 mx-4 p-4 rounded-2xl bg-[#0e101a]/95 backdrop-blur-2xl border border-white/10 shadow-2xl space-y-3 animate-in fade-in slide-in-from-top-4 duration-200"
        >
          <div className="grid grid-cols-2 gap-2">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-xs font-medium px-3 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-200 hover:text-pink-300 border border-white/5 transition-colors text-center"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="pt-2 border-t border-white/10 flex items-center justify-between gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenResume();
              }}
              className="flex-1 flex items-center justify-center gap-2 text-xs font-medium py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-200 border border-white/10"
            >
              <FileText className="w-4 h-4 text-amber-400" />
              <span>Resume</span>
            </button>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-[#0077b5]/20 text-[#38bdf8] border border-[#0077b5]/30"
              title="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-white/5 text-slate-300 border border-white/10"
              title="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
