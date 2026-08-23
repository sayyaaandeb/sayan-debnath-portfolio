import { useState } from 'react';
import { 
  Calculator, 
  TrendingUp, 
  Cpu, 
  DollarSign, 
  ArrowRight, 
  Layers, 
  Sparkles, 
  CheckCircle2, 
  Zap, 
  LineChart,
  Target
} from 'lucide-react';

export default function FinTechSimulation() {
  const [scaleUsers, setScaleUsers] = useState<number>(50000);
  const [techStack, setTechStack] = useState<'MERN FullStack' | 'Native Swift iOS' | 'Microservices Architecture'>('MERN FullStack');
  const [financeLever, setFinanceLever] = useState<'High Velocity SaaS' | 'FinTech Payment Engine' | 'Enterprise Advisory'>('High Velocity SaaS');

  // Simulated metrics
  const estimatedLatency = techStack === 'Native Swift iOS' ? '12ms' : techStack === 'Microservices Architecture' ? '24ms' : '48ms';
  const simulatedAnnualVolume = (scaleUsers * (financeLever === 'FinTech Payment Engine' ? 120 : financeLever === 'High Velocity SaaS' ? 45 : 250)).toLocaleString('en-US');
  const strategicRoi = techStack === 'Native Swift iOS' ? '3.8x' : techStack === 'Microservices Architecture' ? '4.2x' : '3.1x';

  return (
    <section className="py-16 relative overflow-hidden border-y border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="bg-white/5 p-8 sm:p-10 rounded-2xl border border-white/10 backdrop-blur-xl shadow-2xl space-y-8">
          
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/10">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/70 text-[10px] font-semibold uppercase tracking-widest">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                Interactive Thought-Lab
              </div>
              <h3 className="text-2xl sm:text-3xl font-light text-white">
                Tech Architecture ⇄ Financial ROI Simulator
              </h3>
              <p className="text-xs sm:text-sm text-white/50 font-light">
                Explore how software engineering choices translate into business valuation and enterprise scalability.
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-black/40 text-white flex items-center justify-center">
                <Target className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[11px] font-bold text-white uppercase tracking-wider">Strategic Horizon</p>
                <p className="text-[10px] text-pink-300 font-light">Engineering + Finance</p>
              </div>
            </div>
          </div>

          {/* Interactive Controls & Live Projections */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Controls */}
            <div className="lg:col-span-7 space-y-5">
              
              {/* Slider: User Scale */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="font-light text-white/70 uppercase tracking-wider text-[11px]">Active User Scale:</span>
                  <span className="font-mono text-pink-300 font-bold">{scaleUsers.toLocaleString()} Concurrent Users</span>
                </div>
                <input
                  type="range"
                  min="5000"
                  max="500000"
                  step="5000"
                  value={scaleUsers}
                  onChange={(e) => setScaleUsers(Number(e.target.value))}
                  className="w-full h-1.5 bg-black/50 rounded-lg appearance-none cursor-pointer accent-white"
                />
              </div>

              {/* Select: Tech Stack Choice */}
              <div className="space-y-2">
                <label className="text-[11px] font-light text-white/70 uppercase tracking-wider">
                  Engineering Stack Paradigm:
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {(['MERN FullStack', 'Native Swift iOS', 'Microservices Architecture'] as const).map((stack) => (
                    <button
                      key={stack}
                      onClick={() => setTechStack(stack)}
                      className={`text-xs font-semibold py-2.5 px-3 rounded-lg border transition-all ${
                        techStack === stack
                          ? 'bg-white text-black border-white shadow-md'
                          : 'bg-white/5 text-white/60 border-white/5 hover:border-white/15'
                      }`}
                    >
                      {stack}
                    </button>
                  ))}
                </div>
              </div>

              {/* Select: Business Model */}
              <div className="space-y-2">
                <label className="text-[11px] font-light text-white/70 uppercase tracking-wider">
                  Business & Financial Model:
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {(['High Velocity SaaS', 'FinTech Payment Engine', 'Enterprise Advisory'] as const).map((model) => (
                    <button
                      key={model}
                      onClick={() => setFinanceLever(model)}
                      className={`text-xs font-semibold py-2.5 px-3 rounded-lg border transition-all ${
                        financeLever === model
                          ? 'bg-white text-black border-white shadow-md'
                          : 'bg-white/5 text-white/60 border-white/5 hover:border-white/15'
                      }`}
                    >
                      {model}
                    </button>
                  ))}
                </div>
              </div>

            </div>

            {/* Projections Card */}
            <div className="lg:col-span-5 bg-black/40 p-6 rounded-xl border border-white/10 space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="text-xs font-mono text-white/50 uppercase tracking-wider">Simulated Metrics</span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 font-mono">
                  Live Model
                </span>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-white/60 font-light">System P99 Latency:</span>
                  <span className="font-mono font-bold text-sky-300">{estimatedLatency}</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-white/60 font-light">Projected Annual Volume:</span>
                  <span className="font-mono font-bold text-emerald-300">${simulatedAnnualVolume}</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-white/60 font-light">Projected Technology ROI:</span>
                  <span className="font-mono font-bold text-amber-300">{strategicRoi} Multiple</span>
                </div>
              </div>

              <p className="text-[11px] text-white/50 pt-2 border-t border-white/5 leading-relaxed font-light italic">
                "Understanding the economics behind system design is how software engineers evolve into Chief Technology Officers, Management Consultants, and FinTech Leaders."
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
