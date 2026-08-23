import { useState } from 'react';
import { VISION_PILLARS } from '../data/portfolioData';
import { 
  Cpu, 
  TrendingUp, 
  Target, 
  Users, 
  Sparkles, 
  ArrowRight, 
  Briefcase, 
  Layers, 
  ShieldAlert, 
  Building2, 
  LineChart, 
  Award,
  ChevronRight
} from 'lucide-react';

interface FutureVisionProps {
  onOpenContact: () => void;
}

export default function FutureVision({ onOpenContact }: FutureVisionProps) {
  const [activePillar, setActivePillar] = useState<number>(0);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Cpu': return Cpu;
      case 'TrendingUp': return TrendingUp;
      case 'Target': return Target;
      case 'Users': return Users;
      default: return Sparkles;
    }
  };

  const careerRoles = [
    { title: 'Management Consultant', category: 'Strategy & Advisory', icon: Target, tag: 'Strategic Value' },
    { title: 'Investment Banking Professional', category: 'Finance & Capital', icon: LineChart, tag: 'M&A / Valuation' },
    { title: 'Corporate Strategy Manager', category: 'Enterprise Leadership', icon: Building2, tag: 'Growth Roadmaps' },
    { title: 'FinTech Product Manager', category: 'Tech + Finance', icon: Cpu, tag: 'Product Architecture' },
    { title: 'Technology & Finance Strategist', category: 'Cross-Disciplinary', icon: TrendingUp, tag: 'Digital ROI' },
    { title: 'Finance Manager', category: 'Fiscal Governance', icon: Briefcase, tag: 'Capital Allocation' },
  ];

  return (
    <section id="vision" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header with Quote */}
        <div className="text-center max-w-4xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/5 border border-white/10 text-white/70 text-[10px] font-semibold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5 text-pink-400" />
            Strategic Philosophy
          </div>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-white tracking-tight">
            Where Technology{' '}
            <span className="font-bold bg-gradient-to-r from-amber-200 via-pink-100 to-sky-200 bg-clip-text text-transparent">Meets Finance</span>
          </h2>
          
          <div className="relative p-6 sm:p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl shadow-2xl">
            <p className="text-base sm:text-lg md:text-xl text-white/90 font-light italic font-serif leading-relaxed">
              "My goal is not limited to writing code. I want to understand how technology creates business value, how financial decisions shape organizations, and how strategic thinking can transform ideas into scalable businesses."
            </p>
            <div className="mt-4 flex items-center justify-center gap-2 text-xs text-white/50 font-mono">
              <span>— Sayan Debnath</span>
              <span>•</span>
              <span>BCA 2nd Year, SVU Barrackpore</span>
            </div>
          </div>
        </div>

        {/* 4 Interactive Visual Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {VISION_PILLARS.map((pillar, idx) => {
            const Icon = getIcon(pillar.icon);
            const isActive = activePillar === idx;

            return (
              <div
                key={pillar.title}
                onClick={() => setActivePillar(idx)}
                className={`p-6 rounded-2xl cursor-pointer transition-all duration-300 flex flex-col justify-between border backdrop-blur-xl ${
                  isActive
                    ? 'bg-white/[0.09] border-white/30 shadow-2xl scale-[1.01]'
                    : 'bg-white/5 border-white/10 hover:bg-white/[0.07] hover:border-white/20'
                }`}
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-black/40 border border-white/10 flex items-center justify-center mb-4 text-white">
                    <Icon className="w-6 h-6" />
                  </div>

                  <h3 className="text-lg font-bold text-white mb-1 uppercase tracking-wider">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-pink-300 font-light mb-3">
                    {pillar.subtitle}
                  </p>
                  <p className="text-xs text-white/60 leading-relaxed font-light mb-4">
                    {pillar.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-white/5 flex items-center justify-between text-xs">
                  <span className="text-white/40 font-mono">0{idx + 1}</span>
                  <span className={`font-semibold uppercase tracking-wider text-[10px] ${isActive ? 'text-white' : 'text-white/40'}`}>
                    {isActive ? 'Active View' : 'Explore'}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Detailed Active Pillar Breakdown */}
        {VISION_PILLARS[activePillar] && (
          <div className="bg-white/5 p-6 sm:p-8 rounded-2xl border border-white/10 backdrop-blur-xl shadow-2xl mb-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              <div className="lg:col-span-6 space-y-4">
                <div className="flex items-center gap-2 text-xs font-mono text-pink-300">
                  <span>Pillar Focus</span>
                  <span>•</span>
                  <span>Core Integration</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-light text-white">
                  {VISION_PILLARS[activePillar].title}: {VISION_PILLARS[activePillar].subtitle}
                </h3>
                <p className="text-sm text-white/70 leading-relaxed font-light">
                  {VISION_PILLARS[activePillar].description}
                </p>

                <div className="pt-2">
                  <p className="text-xs font-bold uppercase tracking-widest text-white/50 mb-2">
                    Target Strategic Outcomes & Roles:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {VISION_PILLARS[activePillar].roles.map((role) => (
                      <span
                        key={role}
                        className="px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-xs text-white/80 font-light"
                      >
                        {role}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 space-y-2.5">
                <p className="text-xs font-bold uppercase tracking-widest text-white/50 mb-2">
                  Key Disciplines & Competency Focus:
                </p>
                {VISION_PILLARS[activePillar].points.map((point, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 p-3.5 rounded-xl bg-white/5 border border-white/5 text-xs text-white/80 font-light"
                  >
                    <div className="w-5 h-5 rounded-full bg-white/10 text-white flex items-center justify-center font-bold text-[10px] shrink-0 border border-white/10">
                      ✓
                    </div>
                    <span className="leading-relaxed">{point}</span>
                  </div>
                ))}
              </div>

            </div>
          </div>
        )}

        {/* Future Career Horizons Showcase Grid */}
        <div className="space-y-6">
          <div className="text-center space-y-2">
            <h3 className="text-xl sm:text-2xl font-light text-white">
              Target Executive & Advisory Roles
            </h3>
            <p className="text-xs sm:text-sm text-white/50 font-light">
              Realistic, long-term directions post-BCA and MBA in Finance
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {careerRoles.map((role) => {
              const RoleIcon = role.icon;
              return (
                <div
                  key={role.title}
                  className="bg-white/5 p-5 rounded-xl border border-white/10 flex items-center gap-4 hover:border-white/20 transition-all duration-300 group"
                >
                  <div className="w-11 h-11 rounded-lg bg-black/40 border border-white/10 flex items-center justify-center text-white/80 group-hover:text-white transition-colors">
                    <RoleIcon className="w-5 h-5" />
                  </div>
                  <div className="space-y-0.5">
                    <span className="text-[9px] font-mono text-sky-300 uppercase tracking-widest">
                      {role.category}
                    </span>
                    <h4 className="text-sm font-bold text-white group-hover:text-pink-100 transition-colors uppercase tracking-wider">
                      {role.title}
                    </h4>
                    <span className="text-[10px] text-white/40 font-light">
                      {role.tag}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
