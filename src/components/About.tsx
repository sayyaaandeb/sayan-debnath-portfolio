import { useState } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import ProfilePhoto from './ProfilePhoto';
import { 
  GraduationCap, 
  Code, 
  Smartphone, 
  TrendingUp, 
  Target, 
  Award, 
  Compass, 
  Sparkles, 
  CheckCircle, 
  BookOpen, 
  Send,
  Linkedin,
  MapPin
} from 'lucide-react';

interface AboutProps {
  onOpenContact: () => void;
}

export default function About({ onOpenContact }: AboutProps) {
  const [activeHighlight, setActiveHighlight] = useState<number>(0);

  const pillars = [
    {
      title: 'Undergraduate at SVU',
      subtitle: 'BCA 2nd Year • Barrackpore',
      desc: 'Deepening core computer science foundations, Data Structures, OOP, and system design at Swami Vivekanand University.',
      icon: GraduationCap,
      color: 'text-sky-400',
      bg: 'bg-sky-500/10 border-sky-500/20',
    },
    {
      title: 'Full-Stack & iOS Exploration',
      subtitle: 'Modern Web & Native Swift',
      desc: 'Actively building full-stack web applications (React, Node, Express, MongoDB) alongside native iOS applications with Swift and Xcode.',
      icon: Code,
      color: 'text-pink-400',
      bg: 'bg-pink-500/10 border-pink-500/20',
    },
    {
      title: 'Future MBA in Finance',
      subtitle: 'Strategic Business & Capital',
      desc: 'Planning long-term academic excellence in corporate finance, equity markets, and quantitative decision making to bridge engineering with business value.',
      icon: TrendingUp,
      color: 'text-amber-400',
      bg: 'bg-amber-500/10 border-amber-500/20',
    },
    {
      title: 'Tech + Finance Leadership',
      subtitle: 'Consulting, FinTech & Strategy',
      desc: 'Aspiring to lead high-impact teams across management consulting, corporate strategy, FinTech product management, or investment advisory.',
      icon: Target,
      color: 'text-purple-400',
      bg: 'bg-purple-500/10 border-purple-500/20',
    },
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/5 border border-white/10 text-white/70 text-[10px] font-semibold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5 text-pink-400" />
            About Sayan Debnath
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-white tracking-tight">
            Crafting Code Today,{' '}
            <span className="font-bold bg-gradient-to-r from-white via-pink-100 to-blue-200 bg-clip-text text-transparent">Leading Strategy Tomorrow</span>
          </h2>
          <p className="text-white/60 text-sm sm:text-base leading-relaxed font-light">
            A disciplined BCA undergraduate combining strong programming fundamentals with an ambitious, clear-eyed vision in technology, finance, and corporate strategy.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left: Interactive Bio & Profile Showcase Card */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="w-full max-w-md rounded-2xl bg-white/5 p-6 border border-white/10 backdrop-blur-xl shadow-2xl relative group">
              
              {/* Profile Avatar / Photo Box */}
              <div className="flex flex-col items-center mb-6">
                <ProfilePhoto
                  size="xl"
                  rounded="2xl"
                  allowUpload={true}
                  showBadge={true}
                  badgeText="BCA 2nd Year • SVU"
                />
                <p className="text-[10px] text-white/40 font-light mt-4 flex items-center gap-1.5">
                  <Sparkles className="w-3 h-3 text-pink-400" />
                  Hover to upload or change profile photo
                </p>
              </div>

              {/* Quick Details Table */}
              <div className="space-y-2.5 text-xs">
                <div className="flex items-center justify-between p-2.5 rounded-xl bg-white/5 border border-white/5">
                  <span className="text-white/60 flex items-center gap-1.5 font-light">
                    <GraduationCap className="w-3.5 h-3.5 text-sky-400" />
                    University
                  </span>
                  <span className="text-white font-medium text-right">Swami Vivekanand Univ (SVU)</span>
                </div>

                <div className="flex items-center justify-between p-2.5 rounded-xl bg-white/5 border border-white/5">
                  <span className="text-white/60 flex items-center gap-1.5 font-light">
                    <MapPin className="w-3.5 h-3.5 text-pink-400" />
                    Location
                  </span>
                  <span className="text-white font-medium">Barrackpore, Kolkata</span>
                </div>

                <div className="flex items-center justify-between p-2.5 rounded-xl bg-white/5 border border-white/5">
                  <span className="text-white/60 flex items-center gap-1.5 font-light">
                    <Code className="w-3.5 h-3.5 text-amber-400" />
                    Current Focus
                  </span>
                  <span className="text-white font-medium">Full-Stack & iOS Dev</span>
                </div>

                <div className="flex items-center justify-between p-2.5 rounded-xl bg-white/5 border border-white/5">
                  <span className="text-white/60 flex items-center gap-1.5 font-light">
                    <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
                    Future Target
                  </span>
                  <span className="text-amber-200 font-medium">MBA in Finance</span>
                </div>
              </div>

              {/* Direct LinkedIn Button */}
              <div className="mt-4 pt-3 border-t border-white/10 flex items-center gap-2">
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  id="about-linkedin-btn"
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-white/5 hover:bg-white/10 text-white/90 border border-white/10 text-xs font-semibold uppercase tracking-wider transition-colors"
                >
                  <Linkedin className="w-4 h-4 text-sky-400" />
                  <span>Connect on LinkedIn</span>
                </a>
                <button
                  onClick={onOpenContact}
                  id="about-message-btn"
                  className="p-2.5 rounded-xl bg-white text-black hover:bg-pink-100 transition-colors"
                  title="Send Message"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>

            </div>
          </div>

          {/* Right: The Narrative & Journey Breakdown */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="space-y-4 text-white/70 text-sm sm:text-base leading-relaxed font-light">
              <p>
                I am currently a <strong className="text-white font-semibold">BCA 2nd Year student</strong> at <strong className="text-white font-semibold">Swami Vivekanand University (SVU), Barrackpore</strong>. My passion lies in software development, solving complex computational problems, and understanding how modern software powers global enterprises.
              </p>
              
              <p>
                Presently, I am actively honing my craft in both <strong className="text-white font-semibold">Full-Stack Web Development</strong> (MERN stack, RESTful APIs, modern frontend architecture) and native <strong className="text-white font-semibold">iOS Development</strong> (Swift, Xcode, and Apple ecosystems), backed by strong computer science fundamentals in Data Structures, Algorithms, and Object-Oriented Design.
              </p>

              <div className="p-5 rounded-2xl bg-white/5 border border-white/10 text-white/90 backdrop-blur-md">
                <p className="text-xs sm:text-sm italic font-serif leading-relaxed">
                  "My long-term ambition is to pursue an <strong className="text-pink-300 font-semibold">MBA in Finance</strong> and build a high-impact career where <strong className="text-sky-200 font-semibold">technology, financial markets, strategic management, and executive leadership intersect</strong>."
                </p>
              </div>
            </div>

            {/* 4 Interactive Career Facets */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {pillars.map((p, idx) => {
                const Icon = p.icon;
                return (
                  <div
                    key={p.title}
                    onMouseEnter={() => setActiveHighlight(idx)}
                    className={`p-5 rounded-2xl border transition-all duration-300 cursor-pointer backdrop-blur-xl ${
                      activeHighlight === idx
                        ? 'bg-white/[0.08] border-white/25 shadow-xl scale-[1.01]'
                        : 'bg-white/5 border-white/10 hover:bg-white/[0.07] hover:border-white/20'
                    }`}
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <div className={`p-2 rounded-xl bg-black/40 border border-white/10 ${p.color}`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-white uppercase tracking-wider">{p.title}</h4>
                        <p className="text-[11px] text-white/50">{p.subtitle}</p>
                      </div>
                    </div>
                    <p className="text-xs text-white/60 leading-relaxed font-light">
                      {p.desc}
                    </p>
                  </div>
                );
              })}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
