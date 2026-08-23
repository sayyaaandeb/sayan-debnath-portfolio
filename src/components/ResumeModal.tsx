import { useState } from 'react';
import { PERSONAL_INFO, EDUCATION_DATA, SKILL_CATEGORIES } from '../data/portfolioData';
import ProfilePhoto from './ProfilePhoto';
import { 
  X, 
  Printer, 
  Download, 
  ExternalLink, 
  GraduationCap, 
  Mail, 
  Linkedin, 
  Github, 
  MapPin, 
  Code, 
  CheckCircle2, 
  Briefcase,
  TrendingUp,
  Sparkles
} from 'lucide-react';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl max-h-[92vh] rounded-2xl bg-[#0A0B0E] border border-white/10 shadow-2xl overflow-y-auto flex flex-col">
        
        {/* Top Control Bar */}
        <div className="sticky top-0 z-20 px-6 py-4 bg-[#0A0B0E]/90 backdrop-blur-md border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-white" />
            <span className="text-[11px] font-bold text-white uppercase tracking-widest">
              Resume Preview • Sayan Debnath
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold uppercase tracking-wider transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 hover:text-white transition-colors border border-white/5"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Resume Body */}
        <div className="p-8 sm:p-12 space-y-8 text-white/80 font-sans">
          
          {/* Header with Profile Photo */}
          <div className="border-b border-white/10 pb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <ProfilePhoto
                size="lg"
                rounded="xl"
                allowUpload={true}
                showBadge={false}
              />
              <div>
                <h1 className="text-2xl sm:text-3xl font-light text-white">
                  Sayan Debnath
                </h1>
                <p className="text-sm font-light text-pink-300 mt-0.5">
                  BCA 2nd Year Student • Aspiring Full-Stack & iOS Developer
                </p>
                <p className="text-xs text-white/50 mt-0.5 font-light">
                  Long-Term Vision: MBA in Finance • Technology, Strategy & Leadership
                </p>
              </div>
            </div>

            <div className="space-y-1.5 text-xs text-white/70 sm:text-right font-light">
              <p className="flex items-center sm:justify-end gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-pink-400" />
                Barrackpore, Kolkata, India
              </p>
              <p className="flex items-center sm:justify-end gap-1.5">
                <Mail className="w-3.5 h-3.5 text-sky-400" />
                <a href={`mailto:${PERSONAL_INFO.email}`} className="text-white hover:text-pink-300 underline underline-offset-2">
                  {PERSONAL_INFO.email}
                </a>
              </p>
              <p className="flex items-center sm:justify-end gap-1.5">
                <Linkedin className="w-3.5 h-3.5 text-[#38bdf8]" />
                <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noreferrer" className="text-white hover:text-sky-300 underline underline-offset-2">
                  LinkedIn Profile
                </a>
              </p>
            </div>
          </div>

          {/* Executive Summary */}
          <div className="space-y-2">
            <h2 className="text-[10px] font-bold uppercase tracking-widest text-pink-300 flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5" />
              Career Objective & Executive Summary
            </h2>
            <p className="text-xs sm:text-sm text-white/70 leading-relaxed bg-white/5 p-4 rounded-xl border border-white/10 font-light">
              Disciplined 2nd Year Bachelor of Computer Applications (BCA) candidate at Swami Vivekanand University (SVU), Barrackpore, with strong competencies in core programming (Java, Swift, C++, JavaScript), full-stack web architecture, and iOS mobile development. Long-term trajectory targeting an MBA in Finance to lead at the intersection of technology, capital markets, and corporate management consulting.
            </p>
          </div>

          {/* Education */}
          <div className="space-y-3">
            <h2 className="text-[10px] font-bold uppercase tracking-widest text-sky-300 flex items-center gap-2">
              <GraduationCap className="w-3.5 h-3.5" />
              Education
            </h2>
            <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-2">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs">
                <div>
                  <h3 className="text-sm font-medium text-white">
                    Swami Vivekanand University (SVU)
                  </h3>
                  <p className="text-pink-300 font-light text-xs">
                    Bachelor of Computer Applications (BCA) — 2nd Year
                  </p>
                </div>
                <div className="text-white/50 sm:text-right mt-1 sm:mt-0 font-mono text-[11px]">
                  <span>2025 – Present</span>
                  <p className="text-[10px]">Barrackpore, Kolkata</p>
                </div>
              </div>
              <p className="text-xs text-white/60 pt-1 font-light">
                Core Coursework: Data Structures & Algorithms, Object-Oriented Programming (Java/C++), Database Management Systems, Web Technologies, Computer Networks.
              </p>
            </div>
          </div>

          {/* Technical Skills Summary */}
          <div className="space-y-3">
            <h2 className="text-[10px] font-bold uppercase tracking-widest text-amber-300 flex items-center gap-2">
              <Code className="w-3.5 h-3.5" />
              Technical & Analytical Skills
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-1">
                <span className="font-semibold text-white uppercase tracking-wider text-[11px]">Programming Languages:</span>
                <p className="text-white/60 font-light">Java, Swift, Kotlin, C++, JavaScript (ES6+)</p>
              </div>
              <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-1">
                <span className="font-semibold text-white uppercase tracking-wider text-[11px]">Web & Full-Stack:</span>
                <p className="text-white/60 font-light">React.js, Node.js, Express.js, MongoDB, REST APIs, HTML5, CSS3/Tailwind</p>
              </div>
              <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-1">
                <span className="font-semibold text-white uppercase tracking-wider text-[11px]">Mobile Development:</span>
                <p className="text-white/60 font-light">Swift, iOS Development, Xcode, SwiftUI, Android Kotlin basics</p>
              </div>
              <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-1">
                <span className="font-semibold text-white uppercase tracking-wider text-[11px]">Developer Tools & Systems:</span>
                <p className="text-white/60 font-light">Git, GitHub, VS Code, Xcode, Firebase, Agile Methodologies</p>
              </div>
            </div>
          </div>

          {/* Key Roadmap Pillars */}
          <div className="space-y-3">
            <h2 className="text-[10px] font-bold uppercase tracking-widest text-purple-300 flex items-center gap-2">
              <TrendingUp className="w-3.5 h-3.5" />
              Future Roadmap & Strategic Interests
            </h2>
            <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-xs text-white/70 space-y-2 font-light">
              <p>
                <strong className="text-white font-semibold">Immediate Goal:</strong> Software Engineering / Full-Stack & iOS Internships (2026–2028).
              </p>
              <p>
                <strong className="text-white font-semibold">Graduate Vision:</strong> MBA in Finance focusing on Capital Markets, Corporate Strategy, and FinTech Systems.
              </p>
              <p>
                <strong className="text-white font-semibold">Target Roles:</strong> Management Consultant, Investment Banking Professional, FinTech Product Manager, Corporate Strategy Leader.
              </p>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
