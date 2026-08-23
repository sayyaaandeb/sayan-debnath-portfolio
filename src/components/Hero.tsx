import { useState, useEffect } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import ProfilePhoto from './ProfilePhoto';
import { 
  ArrowRight, 
  Send, 
  Code2, 
  Sparkles, 
  GraduationCap, 
  TrendingUp, 
  Briefcase, 
  Smartphone, 
  CheckCircle2, 
  Layers, 
  Terminal,
  ExternalLink,
  ChevronDown
} from 'lucide-react';

interface HeroProps {
  onOpenContact: () => void;
  onOpenResume: () => void;
}

export default function Hero({ onOpenContact, onOpenResume }: HeroProps) {
  const [activeTab, setActiveTab] = useState<'code' | 'finance' | 'vision'>('code');
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-[92vh] pt-28 pb-16 md:pt-36 md:pb-24 flex flex-col justify-center overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Hero Copy & Actions */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* Status Badge */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
              <span className="text-[11px] uppercase tracking-wider text-white/80 font-semibold">
                BCA 2nd Year • SVU Barrackpore
              </span>
              <span className="w-1 h-1 rounded-full bg-white/30" />
              <span className="text-[10px] uppercase tracking-wider text-pink-300 font-medium">
                Software & Finance
              </span>
            </div>

            {/* Main Greeting & Headline */}
            <div className="space-y-2">
              <h1 
                id="hero-main-title" 
                className="text-5xl sm:text-6xl md:text-7xl font-light tracking-tight text-white leading-[1.08]"
              >
                Hi, I'm <br />
                <span className="font-bold bg-gradient-to-r from-white via-pink-100 to-blue-200 bg-clip-text text-transparent">
                  Sayan Debnath.
                </span>
              </h1>

              {/* Subtitle */}
              <h2 className="text-base sm:text-lg md:text-xl font-light text-white/80 tracking-wide">
                Future Software Engineer <span className="text-pink-400">&</span> Finance Enthusiast
              </h2>
            </div>

            {/* Short Description */}
            <p className="text-sm sm:text-base text-white/60 max-w-xl leading-relaxed font-light">
              Building technology foundations today at Swami Vivekanand University (SVU), Barrackpore, with strong competencies in Full-Stack and iOS Development to lead strategic business and FinTech transformations tomorrow.
            </p>

            {/* Key Focus Pills */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-lg text-[10px] uppercase tracking-wider font-semibold text-white/80 flex items-center gap-1.5">
                <Code2 className="w-3.5 h-3.5 text-pink-400" />
                Full-Stack (MERN)
              </span>
              <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-lg text-[10px] uppercase tracking-wider font-semibold text-white/80 flex items-center gap-1.5">
                <Smartphone className="w-3.5 h-3.5 text-sky-400" />
                iOS (Swift & Xcode)
              </span>
              <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-lg text-[10px] uppercase tracking-wider font-semibold text-white/80 flex items-center gap-1.5">
                <TrendingUp className="w-3.5 h-3.5 text-amber-300" />
                MBA in Finance
              </span>
              <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-lg text-[10px] uppercase tracking-wider font-semibold text-white/80 flex items-center gap-1.5">
                <Briefcase className="w-3.5 h-3.5 text-purple-300" />
                Strategy & Leadership
              </span>
            </div>

            {/* Primary Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
              <a
                href="#projects"
                id="hero-view-projects-btn"
                className="flex items-center justify-center gap-2.5 px-8 py-3.5 bg-white text-black text-xs font-bold uppercase tracking-widest rounded-lg hover:bg-pink-100 transition-all shadow-lg hover:shadow-white/20 active:scale-95"
              >
                <span>View My Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                onClick={onOpenContact}
                id="hero-lets-connect-btn"
                className="flex items-center justify-center gap-2.5 px-8 py-3.5 border border-white/20 text-xs font-bold uppercase tracking-widest rounded-lg backdrop-blur-md bg-white/5 hover:bg-white/10 hover:border-white/30 text-white transition-all active:scale-95"
              >
                <Send className="w-3.5 h-3.5 text-pink-400" />
                <span>Let's Connect</span>
              </button>
            </div>

            {/* University & Credentials Footnote */}
            <div className="pt-4 border-t border-white/5 flex flex-wrap items-center gap-4 text-xs text-white/50">
              <div className="flex items-center gap-1.5">
                <GraduationCap className="w-4 h-4 text-sky-400" />
                <span className="text-white/80 font-medium">Swami Vivekanand University</span>
                <span>• Barrackpore</span>
              </div>
              <span className="hidden sm:inline text-white/20">•</span>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span className="text-white/80">Software Engineering & Finance</span>
              </div>
            </div>

          </div>

          {/* Right Column: Atmospheric Multi-Layered Tech Canvas & Sayan's Profile */}
          <div className="lg:col-span-5 relative flex justify-center items-center">
            <div className="relative w-full max-w-md bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-xl space-y-5 shadow-2xl">
              
              {/* Profile Card Header with Sayan's Photo */}
              <div className="flex items-center gap-3.5 pb-4 border-b border-white/10">
                <ProfilePhoto
                  size="md"
                  rounded="xl"
                  allowUpload={true}
                  showBadge={false}
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-white uppercase tracking-wider truncate">
                      Sayan Debnath
                    </h3>
                    <span className="flex items-center gap-1 text-[9px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      SVU_BCA_2026
                    </span>
                  </div>
                  <p className="text-[11px] text-pink-300 font-light truncate">
                    Aspiring Full-Stack & iOS Engineer
                  </p>
                  <p className="text-[10px] text-white/40 font-mono">
                    Future MBA in Finance
                  </p>
                </div>
              </div>

              {/* Top Bar of the Visual */}
              <div className="flex items-center justify-between border-b border-white/5 pb-2 text-[11px]">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-pink-500" />
                  <div className="w-2 h-2 rounded-full bg-yellow-500" />
                  <div className="w-2 h-2 rounded-full bg-blue-500" />
                  <span className="ml-1 text-[10px] font-mono text-white/50 tracking-wider">sayan-debnath.dev</span>
                </div>
                <span className="text-[10px] text-white/40 font-mono">System Active</span>
              </div>

              {/* Visual Content Switcher based on Active Tab */}
              <div className="py-1">
                {activeTab === 'code' && (
                  <div className="space-y-3 animate-in fade-in duration-300">
                    <div className="flex items-center justify-between text-[11px] text-white/60 font-mono">
                      <span className="text-pink-300">import</span> SayanProfile <span className="text-sky-300">from</span> 'SVU';
                    </div>
                    <div className="bg-black/30 p-4 rounded-xl border border-white/5 font-mono text-xs space-y-1.5 text-left">
                      <p className="text-white/40">// Software Foundations & Core Stack</p>
                      <p><span className="text-sky-300">const</span> <span className="text-yellow-200">skills</span> = [</p>
                      <p className="pl-4 text-emerald-300">"Java", "Swift", "C++",</p>
                      <p className="pl-4 text-pink-300">"React.js", "Node.js", "MongoDB"</p>
                      <p>];</p>
                      <p className="text-white/40">// Strategic Direction</p>
                      <p><span className="text-purple-300">targetRole</span> = <span className="text-amber-200">"Full-Stack / iOS Dev"</span>;</p>
                    </div>
                  </div>
                )}

                {activeTab === 'finance' && (
                  <div className="space-y-3 animate-in fade-in duration-300">
                    <div className="flex items-center justify-between text-[11px] text-white/60">
                      <span className="text-amber-300 font-semibold uppercase tracking-wider text-[10px]">Future MBA in Finance</span>
                      <span className="text-[10px] text-white/40 font-mono">Long-Term Horizon</span>
                    </div>
                    <div className="bg-black/30 p-4 rounded-xl border border-white/5 space-y-3 text-left">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-white/80">Capital Markets & Valuation</span>
                        <span className="text-emerald-400 font-mono font-semibold">+ Strategic ROI</span>
                      </div>
                      <div className="w-full bg-white/10 rounded-full h-1.5 overflow-hidden">
                        <div className="bg-gradient-to-r from-amber-400 to-pink-400 h-full rounded-full w-4/5" />
                      </div>
                      <p className="text-[11px] text-white/50 leading-relaxed">
                        Management Consulting • FinTech Architecture • Corporate Strategy Leadership
                      </p>
                    </div>
                  </div>
                )}

                {activeTab === 'vision' && (
                  <div className="space-y-3 animate-in fade-in duration-300">
                    <div className="flex items-center justify-between text-[11px] text-white/60">
                      <span className="text-sky-300 font-semibold uppercase tracking-wider text-[10px]">4 Strategic Pillars</span>
                      <span className="text-[10px] text-pink-300 font-mono">SVU ➔ Global</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-center text-xs">
                      <div className="p-2.5 rounded-xl bg-white/5 border border-white/5">
                        <p className="font-bold text-sky-300 text-[11px] uppercase tracking-wider">Technology</p>
                        <p className="text-[10px] text-white/50">Full-Stack & iOS</p>
                      </div>
                      <div className="p-2.5 rounded-xl bg-white/5 border border-white/5">
                        <p className="font-bold text-amber-300 text-[11px] uppercase tracking-wider">Finance</p>
                        <p className="text-[10px] text-white/50">Markets & ROI</p>
                      </div>
                      <div className="p-2.5 rounded-xl bg-white/5 border border-white/5">
                        <p className="font-bold text-purple-300 text-[11px] uppercase tracking-wider">Strategy</p>
                        <p className="text-[10px] text-white/50">Consulting</p>
                      </div>
                      <div className="p-2.5 rounded-xl bg-white/5 border border-white/5">
                        <p className="font-bold text-pink-300 text-[11px] uppercase tracking-wider">Leadership</p>
                        <p className="text-[10px] text-white/50">Executive Vision</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Interactive Micro Switcher Tabs */}
              <div className="grid grid-cols-3 gap-1 bg-black/40 p-1 rounded-xl border border-white/5">
                <button
                  onClick={() => setActiveTab('code')}
                  className={`text-[10px] font-bold uppercase tracking-wider py-2 rounded-lg transition-all ${
                    activeTab === 'code'
                      ? 'bg-white/10 text-white border border-white/10'
                      : 'text-white/40 hover:text-white'
                  }`}
                >
                  Engineering
                </button>
                <button
                  onClick={() => setActiveTab('finance')}
                  className={`text-[10px] font-bold uppercase tracking-wider py-2 rounded-lg transition-all ${
                    activeTab === 'finance'
                      ? 'bg-white/10 text-amber-300 border border-white/10'
                      : 'text-white/40 hover:text-white'
                  }`}
                >
                  Finance
                </button>
                <button
                  onClick={() => setActiveTab('vision')}
                  className={`text-[10px] font-bold uppercase tracking-wider py-2 rounded-lg transition-all ${
                    activeTab === 'vision'
                      ? 'bg-white/10 text-sky-300 border border-white/10'
                      : 'text-white/40 hover:text-white'
                  }`}
                >
                  Vision
                </button>
              </div>

            </div>

            {/* Floating Badges */}
            <div 
              className="absolute -top-4 -left-4 sm:-left-6 p-3 rounded-xl bg-white/5 border border-white/10 backdrop-blur-xl shadow-xl hidden sm:flex items-center gap-3 animate-bounce [animation-duration:5s]"
            >
              <div className="w-8 h-8 rounded-lg bg-black/40 flex items-center justify-center text-white border border-white/10">
                <Smartphone className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[11px] font-bold text-white uppercase tracking-wider">Full-Stack & iOS</p>
                <p className="text-[9px] text-white/50 font-light">React • Node • Swift</p>
              </div>
            </div>

            <div 
              className="absolute -bottom-4 -right-2 sm:-right-4 p-3 rounded-xl bg-white/5 border border-white/10 backdrop-blur-xl shadow-xl hidden sm:flex items-center gap-3 animate-bounce [animation-duration:6s]"
            >
              <div className="w-8 h-8 rounded-lg bg-black/40 flex items-center justify-center text-sky-300 border border-white/10">
                <GraduationCap className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[11px] font-bold text-white uppercase tracking-wider">Swami Vivekanand Univ</p>
                <p className="text-[9px] text-pink-300 font-light">BCA 2nd Year • Barrackpore</p>
              </div>
            </div>

          </div>

        </div>
      </div>

      {/* Subtle Scroll Down Indicator */}
      <div className="mt-12 flex justify-center">
        <a
          href="#about"
          id="hero-scroll-indicator"
          className="flex flex-col items-center gap-1.5 text-xs text-white/40 hover:text-white transition-colors group"
        >
          <span className="text-[10px] font-medium tracking-widest uppercase opacity-75 group-hover:opacity-100">
            Explore Portfolio
          </span>
          <ChevronDown className="w-4 h-4 text-white/60 animate-bounce" />
        </a>
      </div>
    </section>
  );
}
