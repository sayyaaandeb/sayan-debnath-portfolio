import { useState } from 'react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { 
  Code2, 
  Sparkles, 
  Layers, 
  CheckCircle2, 
  Cpu, 
  Flame, 
  BrainCircuit, 
  TrendingUp, 
  Database, 
  Globe, 
  Search, 
  Filter,
  ShieldCheck,
  Zap
} from 'lucide-react';

export default function TechSkills() {
  const [activeCategoryTab, setActiveCategoryTab] = useState<string>('All');
  const [activeTierFilter, setActiveTierFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const tiers = [
    { label: 'All', count: 28, color: 'text-white' },
    { label: 'Strong Foundation', badge: 'Strong Foundation', color: 'text-sky-300 border-sky-500/30 bg-sky-500/10' },
    { label: 'Developing', badge: 'Developing', color: 'text-pink-300 border-pink-500/30 bg-pink-500/10' },
    { label: 'Currently Exploring', badge: 'Currently Exploring', color: 'text-amber-300 border-amber-500/30 bg-amber-500/10' },
  ];

  const categoryNames = ['All', ...SKILL_CATEGORIES.map((c) => c.title)];

  // Flatten skills with category info
  const allSkills = SKILL_CATEGORIES.flatMap((cat) =>
    cat.skills.map((skill) => ({
      ...skill,
      category: cat.title,
      tier: cat.level,
    }))
  );

  const filteredSkills = allSkills.filter((skill) => {
    const matchesCategory = activeCategoryTab === 'All' || skill.category === activeCategoryTab;
    const matchesTier = activeTierFilter === 'All' || skill.tier === activeTierFilter;
    const matchesSearch = searchQuery === '' || 
      skill.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      skill.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      skill.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesTier && matchesSearch;
  });

  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/5 border border-white/10 text-white/70 text-[10px] font-semibold uppercase tracking-widest">
            <Cpu className="w-3.5 h-3.5 text-sky-400" />
            Engineering & Strategic Competencies
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-white tracking-tight">
            Technical Stack &{' '}
            <span className="font-bold bg-gradient-to-r from-white via-pink-100 to-blue-200 bg-clip-text text-transparent">Skill Matrix</span>
          </h2>
          <p className="text-white/60 text-sm sm:text-base leading-relaxed font-light">
            Organized by structural mastery: from core programming languages and full-stack web technologies to native mobile engineering and financial strategy.
          </p>
        </div>

        {/* 3 Tier Explanation Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
          
          <div 
            onClick={() => setActiveTierFilter(activeTierFilter === 'Strong Foundation' ? 'All' : 'Strong Foundation')}
            className={`p-6 rounded-2xl cursor-pointer transition-all duration-300 backdrop-blur-xl border ${
              activeTierFilter === 'Strong Foundation'
                ? 'bg-white/[0.09] border-sky-400/40 shadow-xl'
                : 'bg-white/5 border-white/10 hover:bg-white/[0.07] hover:border-white/20'
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider bg-white/10 text-sky-300 border border-white/10">
                Strong Foundation
              </span>
              <ShieldCheck className="w-5 h-5 text-sky-400" />
            </div>
            <p className="text-xs text-white/70 mb-2 font-light">
              Rigorous fundamentals, algorithmic logic, OOP architecture, and core syntax.
            </p>
            <p className="text-[11px] font-mono text-sky-200/90">
              Java • Swift • Kotlin • C++ • HTML5 • CSS3 • JavaScript
            </p>
          </div>

          <div 
            onClick={() => setActiveTierFilter(activeTierFilter === 'Developing' ? 'All' : 'Developing')}
            className={`p-6 rounded-2xl cursor-pointer transition-all duration-300 backdrop-blur-xl border ${
              activeTierFilter === 'Developing'
                ? 'bg-white/[0.09] border-pink-400/40 shadow-xl'
                : 'bg-white/5 border-white/10 hover:bg-white/[0.07] hover:border-white/20'
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider bg-white/10 text-pink-300 border border-white/10">
                Developing
              </span>
              <Zap className="w-5 h-5 text-pink-400" />
            </div>
            <p className="text-xs text-white/70 mb-2 font-light">
              Building full-stack projects, creating REST APIs, and state-driven web platforms.
            </p>
            <p className="text-[11px] font-mono text-pink-200/90">
              React.js • Node.js • Express.js • MongoDB • REST APIs
            </p>
          </div>

          <div 
            onClick={() => setActiveTierFilter(activeTierFilter === 'Currently Exploring' ? 'All' : 'Currently Exploring')}
            className={`p-6 rounded-2xl cursor-pointer transition-all duration-300 backdrop-blur-xl border ${
              activeTierFilter === 'Currently Exploring'
                ? 'bg-white/[0.09] border-amber-400/40 shadow-xl'
                : 'bg-white/5 border-white/10 hover:bg-white/[0.07] hover:border-white/20'
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider bg-white/10 text-amber-300 border border-white/10">
                Currently Exploring
              </span>
              <Sparkles className="w-5 h-5 text-amber-400" />
            </div>
            <p className="text-xs text-white/70 mb-2 font-light">
              Advanced algorithms, native iOS architectures, AI tools, and financial market modeling.
            </p>
            <p className="text-[11px] font-mono text-amber-200/90">
              iOS (Xcode) • Advanced DSA • AI Systems • Financial Markets
            </p>
          </div>

        </div>

        {/* Filter Controls & Search */}
        <div className="bg-white/5 border border-white/10 backdrop-blur-xl p-4 rounded-2xl mb-8 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            
            {/* Category Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full scrollbar-none">
              {categoryNames.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategoryTab(cat)}
                  className={`text-xs font-medium px-3.5 py-2 rounded-xl whitespace-nowrap transition-all uppercase tracking-wider ${
                    activeCategoryTab === cat
                      ? 'bg-white text-black font-bold shadow-md shadow-white/10'
                      : 'bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/5'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Live Search Field */}
            <div className="relative min-w-[220px]">
              <Search className="w-4 h-4 text-white/40 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search skill (e.g. Java, Swift, React)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-black/40 text-xs text-white pl-9 pr-3 py-2.5 rounded-xl border border-white/10 focus:outline-none focus:border-white/30"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white text-xs"
                >
                  ✕
                </button>
              )}
            </div>

          </div>

          {/* Active Filter Indicator */}
          {(activeCategoryTab !== 'All' || activeTierFilter !== 'All' || searchQuery !== '') && (
            <div className="flex items-center gap-2 pt-2 border-t border-white/10 text-xs text-white/50 font-light">
              <span>Filtering by:</span>
              {activeCategoryTab !== 'All' && (
                <span className="px-2 py-0.5 rounded-md bg-white/10 text-pink-300 border border-white/10 font-medium">
                  {activeCategoryTab}
                </span>
              )}
              {activeTierFilter !== 'All' && (
                <span className="px-2 py-0.5 rounded-md bg-white/10 text-sky-300 border border-white/10 font-medium">
                  {activeTierFilter}
                </span>
              )}
              {searchQuery && (
                <span className="px-2 py-0.5 rounded-md bg-white/10 text-amber-300 border border-white/10 font-medium">
                  "{searchQuery}"
                </span>
              )}
              <button
                onClick={() => {
                  setActiveCategoryTab('All');
                  setActiveTierFilter('All');
                  setSearchQuery('');
                }}
                className="ml-auto text-pink-300 hover:underline text-xs"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredSkills.map((skill, index) => {
            const isStrong = skill.tier === 'Strong Foundation';
            const isDeveloping = skill.tier === 'Developing';
            const isExploring = skill.tier === 'Currently Exploring';

            return (
              <div
                key={`${skill.name}-${index}`}
                className="bg-white/5 hover:bg-white/[0.08] backdrop-blur-xl p-5 rounded-2xl border border-white/10 hover:border-white/20 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2.5">
                      <div className={`w-9 h-9 rounded-xl flex items-center justify-center border ${
                        isStrong 
                          ? 'bg-sky-500/10 border-sky-500/20 text-sky-300' 
                          : isDeveloping 
                          ? 'bg-pink-500/10 border-pink-500/20 text-pink-300'
                          : 'bg-amber-500/10 border-amber-500/20 text-amber-300'
                      }`}>
                        <Code2 className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-white group-hover:text-pink-100 transition-colors uppercase tracking-wider">
                          {skill.name}
                        </h4>
                        <p className="text-[10px] text-white/40 font-mono">
                          {skill.category}
                        </p>
                      </div>
                    </div>

                    <span className={`text-[9px] font-semibold px-2 py-0.5 rounded-full border ${
                      isStrong
                        ? 'bg-white/5 text-sky-300 border-white/10'
                        : isDeveloping
                        ? 'bg-white/5 text-pink-300 border-white/10'
                        : 'bg-white/5 text-amber-300 border-white/10'
                    }`}>
                      {skill.level}
                    </span>
                  </div>

                  <p className="text-xs text-white/60 leading-relaxed font-light">
                    {skill.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-[10px] text-white/40">
                  <span className="flex items-center gap-1 font-light">
                    <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                    Verified Focus
                  </span>
                  <span className="font-mono text-white/30">SVU • BCA</span>
                </div>
              </div>
            );
          })}
        </div>

        {filteredSkills.length === 0 && (
          <div className="text-center py-16 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-xl">
            <p className="text-sm text-white/50">No skills match your active filter.</p>
            <button
              onClick={() => {
                setActiveCategoryTab('All');
                setActiveTierFilter('All');
                setSearchQuery('');
              }}
              className="mt-3 text-xs text-pink-300 hover:underline"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
