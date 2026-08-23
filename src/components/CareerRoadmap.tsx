import { useState } from 'react';
import { CAREER_ROADMAP } from '../data/portfolioData';
import { 
  GraduationCap, 
  Code, 
  Briefcase, 
  Crown, 
  ArrowDown, 
  Sparkles, 
  CheckCircle2, 
  Clock, 
  Compass, 
  ChevronRight,
  TrendingUp,
  Target
} from 'lucide-react';

export default function CareerRoadmap() {
  const [selectedMilestone, setSelectedMilestone] = useState<number>(0);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'GraduationCap': return GraduationCap;
      case 'Code': return Code;
      case 'Briefcase': return Briefcase;
      case 'Crown': return Crown;
      default: return Sparkles;
    }
  };

  return (
    <section id="roadmap" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/5 border border-white/10 text-white/70 text-[10px] font-semibold uppercase tracking-widest">
            <Compass className="w-3.5 h-3.5 text-amber-400" />
            Evolution & Vision
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-white tracking-tight">
            Strategic <span className="font-bold bg-gradient-to-r from-amber-200 via-pink-100 to-sky-200 bg-clip-text text-transparent">Career Roadmap</span>
          </h2>
          <p className="text-white/60 text-sm sm:text-base leading-relaxed font-light">
            A structured, realistic trajectory transitioning from undergraduate software engineering excellence into executive finance, corporate strategy, and technology leadership.
          </p>
        </div>

        {/* Interactive Roadmap Timeline Tabs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {CAREER_ROADMAP.map((item, index) => {
            const Icon = getIcon(item.icon);
            const isSelected = selectedMilestone === index;
            const isCurrent = item.status === 'In Progress';
            const isUpcoming = item.status === 'Upcoming';

            return (
              <div
                key={item.year}
                onClick={() => setSelectedMilestone(index)}
                className={`p-6 rounded-2xl cursor-pointer transition-all duration-300 relative border backdrop-blur-xl ${
                  isSelected
                    ? 'bg-white/[0.09] border-white/30 shadow-2xl scale-[1.01]'
                    : 'bg-white/5 border-white/10 hover:bg-white/[0.07] hover:border-white/20'
                }`}
              >
                {/* Top Badge */}
                <div className="flex items-center justify-between mb-3">
                  <span className={`text-[9px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border ${
                    isCurrent
                      ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20'
                      : isUpcoming
                      ? 'bg-sky-500/10 text-sky-300 border-sky-500/20'
                      : 'bg-amber-500/10 text-amber-300 border-amber-500/20'
                  }`}>
                    {item.status}
                  </span>
                  <div className={`p-2 rounded-xl border ${
                    isSelected ? 'bg-white/10 text-pink-300 border-white/20' : 'bg-black/30 text-white/50 border-white/5'
                  }`}>
                    <Icon className="w-4 h-4" />
                  </div>
                </div>

                <div className="space-y-1">
                  <p className="text-xs font-mono font-semibold text-pink-300">
                    {item.year}
                  </p>
                  <h3 className="text-sm font-bold text-white leading-tight uppercase tracking-wider">
                    {item.stage}
                  </h3>
                  <p className="text-xs text-white/50 font-light">
                    {item.role}
                  </p>
                </div>

                {isSelected && (
                  <div className="mt-3 flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-pink-300">
                    <span>View Roadmap Breakdown</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Selected Milestone Detailed View */}
        {CAREER_ROADMAP[selectedMilestone] && (
          <div className="bg-white/5 p-6 sm:p-8 rounded-3xl border border-white/10 backdrop-blur-xl shadow-2xl relative overflow-hidden">
            <div className="relative z-10 space-y-6">
              
              {/* Header Info */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/10">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-mono font-bold text-pink-400">
                      Phase {selectedMilestone + 1} ({CAREER_ROADMAP[selectedMilestone].year})
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-white/30" />
                    <span className="text-xs text-white/60">
                      {CAREER_ROADMAP[selectedMilestone].stage}
                    </span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-light text-white">
                    {CAREER_ROADMAP[selectedMilestone].title}
                  </h3>
                  <p className="text-sm font-light text-sky-300">
                    Target Role: {CAREER_ROADMAP[selectedMilestone].role}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {CAREER_ROADMAP[selectedMilestone].tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-xl bg-white/5 border border-white/10 text-xs font-mono text-white/70"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Narrative & Strategic Focus */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                <div className="lg:col-span-6 space-y-4">
                  <h4 className="text-xs font-bold uppercase tracking-widest text-white/70 flex items-center gap-2">
                    <Target className="w-4 h-4 text-pink-400" />
                    Phase Objectives & Philosophy
                  </h4>
                  <p className="text-sm text-white/70 leading-relaxed bg-black/40 p-5 rounded-2xl border border-white/5 font-light">
                    {CAREER_ROADMAP[selectedMilestone].description}
                  </p>
                  
                  {selectedMilestone === 0 && (
                    <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-xs text-sky-200 font-light">
                      <strong className="text-white font-semibold">Current Active Status:</strong> Enrolled in BCA Year 2 at Swami Vivekanand University, Barrackpore. Actively building projects and honing programming skills daily.
                    </div>
                  )}

                  {selectedMilestone === 1 && (
                    <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-xs text-pink-200 font-light">
                      <strong className="text-white font-semibold">Industry Target:</strong> Transitioning from collegiate projects to high-impact production code in agile teams.
                    </div>
                  )}

                  {selectedMilestone === 2 && (
                    <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-xs text-amber-200 font-light">
                      <strong className="text-white font-semibold">Academic Expansion:</strong> Combining software engineering discipline with corporate financial analytics and capital market strategies.
                    </div>
                  )}

                  {selectedMilestone === 3 && (
                    <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-xs text-purple-200 font-light">
                      <strong className="text-white font-semibold">Executive Horizon:</strong> Management Consulting, Investment Banking Advisory, FinTech Product Management, and Corporate Strategy.
                    </div>
                  )}
                </div>

                <div className="lg:col-span-6 space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-widest text-white/70 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    Core Action Pillars
                  </h4>
                  <div className="space-y-2.5">
                    {CAREER_ROADMAP[selectedMilestone].focus.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-3 p-3.5 rounded-xl bg-white/5 border border-white/5 text-xs text-white/80 font-light"
                      >
                        <span className="w-5 h-5 rounded-full bg-white/10 text-white flex items-center justify-center font-bold text-[10px] shrink-0 border border-white/10">
                          {idx + 1}
                        </span>
                        <span className="leading-relaxed">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
}
