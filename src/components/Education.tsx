import { EDUCATION_DATA } from '../data/portfolioData';
import { 
  GraduationCap, 
  BookOpen, 
  Award, 
  MapPin, 
  Calendar, 
  CheckCircle2, 
  Layers, 
  Binary, 
  Code, 
  Sparkles,
  School
} from 'lucide-react';

export default function Education() {
  return (
    <section id="education" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/5 border border-white/10 text-white/70 text-[10px] font-semibold uppercase tracking-widest">
            <School className="w-3.5 h-3.5 text-sky-400" />
            Academic Foundations
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-white tracking-tight">
            Education & <span className="font-bold bg-gradient-to-r from-white via-pink-100 to-blue-200 bg-clip-text text-transparent">Academics</span>
          </h2>
          <p className="text-white/60 text-sm sm:text-base leading-relaxed font-light">
            Formal computer science training at Swami Vivekanand University, establishing strong problem-solving and software engineering foundations.
          </p>
        </div>

        {/* Main Education Showcase Card */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-white/5 p-8 sm:p-10 rounded-2xl border border-white/10 backdrop-blur-xl shadow-2xl relative overflow-hidden">
            
            {/* Top Badge & Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-2xl bg-black/40 border border-white/10 flex items-center justify-center text-white shrink-0">
                  <GraduationCap className="w-7 h-7" />
                </div>
                <div>
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 text-[10px] font-bold uppercase tracking-wider mb-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    {EDUCATION_DATA.status}
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-light text-white">
                    {EDUCATION_DATA.institution}
                  </h3>
                  <p className="text-sm font-light text-pink-300">
                    {EDUCATION_DATA.degree}
                  </p>
                </div>
              </div>

              <div className="space-y-1 sm:text-right">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-xs font-mono text-white/70">
                  <Calendar className="w-3.5 h-3.5 text-sky-400" />
                  <span>{EDUCATION_DATA.year}</span>
                </div>
                <div className="flex items-center sm:justify-end gap-1 text-xs text-white/50">
                  <MapPin className="w-3.5 h-3.5 text-pink-400" />
                  <span>{EDUCATION_DATA.location}</span>
                </div>
              </div>
            </div>

            {/* Description & Narrative */}
            <div className="py-6 space-y-4">
              <p className="text-sm text-white/70 leading-relaxed font-light">
                {EDUCATION_DATA.description}
              </p>

              {/* Highlights */}
              <div className="space-y-2.5">
                <h4 className="text-xs font-bold uppercase tracking-widest text-white/60 flex items-center gap-2">
                  <Award className="w-4 h-4 text-amber-400" />
                  Academic & Technical Highlights:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {EDUCATION_DATA.highlights.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2.5 p-3.5 rounded-xl bg-white/5 border border-white/5 text-xs text-white/80 font-light"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Core Coursework Tags */}
            <div className="pt-6 border-t border-white/10 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-widest text-white/60 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-sky-400" />
                Key Academic Coursework:
              </h4>
              <div className="flex flex-wrap gap-2">
                {EDUCATION_DATA.coursework.map((course) => (
                  <span
                    key={course}
                    className="px-3.5 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs font-mono text-sky-200"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
