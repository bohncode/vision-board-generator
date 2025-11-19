import Link from 'next/link';
import { ArrowRight, Sparkles, Image, Download, Brain, Layers } from 'lucide-react';

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-obsidian text-white selection:bg-neon-cyan selection:text-charcoal overflow-hidden">
      
      {/* --- AMBIENT BACKGROUNDS --- */}
      
      {/* 1. Base Grid (Static) */}
      <div 
        className="fixed inset-0 z-0 pointer-events-none opacity-[0.15]"
        style={{
          backgroundImage: `
            linear-gradient(to right, #333 1px, transparent 1px),
            linear-gradient(to bottom, #333 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
          maskImage: 'radial-gradient(circle at center, black 40%, transparent 100%)' 
        }}
      />

      {/* 2. Digital Noise Texture (Subtle Grain) */}
      <div className="fixed inset-0 z-0 opacity-[0.03] pointer-events-none mix-blend-overlay"
           style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22 opacity=%221%22/%3E%3C/svg%3E")' }}
      />
      
      {/* ADDED: Subtle Neon Cyan Glow for Consistency */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[700px] bg-neon-cyan/5 blur-[150px] rounded-full pointer-events-none -z-10" />

      {/* --- HERO SECTION --- */}
      <section className="relative pt-32 pb-32 z-10">
        
        {/* GEOMETRIC ANIMATION: The "Neuro-Core" Rings */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] md:w-[800px] md:h-[800px] pointer-events-none -z-10 opacity-40">
          {/* Ring 1: Slow Spin */}
          <div className="absolute inset-0 border border-white/5 rounded-full animate-[spin_60s_linear_infinite]" />
          {/* Ring 2: Medium Spin Reverse */}
          <div className="absolute inset-[15%] border border-neon-cyan/20 rounded-full border-dashed animate-[spin_40s_linear_infinite_reverse]" />
          {/* Ring 3: Fast Spin (Uses the now-defined neon-purple) */}
          <div className="absolute inset-[30%] border border-neon-purple/20 rounded-full animate-[spin_20s_linear_infinite]" />
          {/* Core Glow */}
          <div className="absolute inset-[40%] bg-neon-cyan/10 blur-[50px] rounded-full animate-pulse" />
        </div>

        <div className="relative max-w-5xl mx-auto px-6 text-center">
          
          {/* Minimal Badge */}
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md mb-12 animate-fade-in-up">
            <Sparkles size={14} className="text-neon-cyan" />
            <span className="text-xs font-medium tracking-[0.2em] text-gray-300 uppercase">
              Neuro-Visual Programming
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-6xl md:text-8xl font-serif font-medium mb-8 tracking-tight leading-[1] drop-shadow-2xl">
            Your Perfect <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-500 italic">
              Vision Board.
            </span>
          </h1>

          {/* Subtext */}
          <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-12 leading-relaxed font-light">
            A scientific approach to manifestation. Hack your Reticular Activating System with a vision board designed for <span className="text-white font-normal">deep pattern recognition</span>.
          </p>

          {/* Primary Action */}
          <Link 
            href="/create"
            className="group relative inline-flex items-center justify-center px-12 py-5 overflow-hidden rounded-sm transition-all duration-300 bg-white text-black hover:bg-neon-cyan"
          >
            <span className="relative text-[15px] font-bold tracking-widest uppercase z-10">
              Create Yours
            </span>
            <ArrowRight size={18} className="relative ml-2 z-10 group-hover:translate-x-1 transition-transform" />
            
            {/* Button Glow Effect */}
            <div className="absolute inset-0 bg-white group-hover:bg-neon-cyan transition-colors duration-300 blur-md opacity-50" />
          </Link>
        </div>
      </section>

      {/* --- HOW IT WORKS --- */}
      <section className="py-32 relative border-t border-white/5 bg-black/40 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-serif text-white mb-4">The Process</h2>
            <p className="text-gray-500 font-light">From abstraction to visual imprint.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Step 1 */}
            <div className="p-8 border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] transition-all duration-500 group">
              <div className="w-12 h-12 rounded-full bg-charcoal border border-white/10 flex items-center justify-center mb-6 group-hover:border-neon-cyan/50 group-hover:text-neon-cyan transition-all">
                <Image size={20} />
              </div>
              <h3 className="text-lg font-medium text-white mb-3">1. Upload Imagery</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                Select 5-7 images that trigger an emotional response. These serve as the data anchors for your brain.
              </p>
            </div>

            {/* Step 2 */}
            <div className="p-8 border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] transition-all duration-500 group">
              <div className="w-12 h-12 rounded-full bg-charcoal border border-white/10 flex items-center justify-center mb-6 group-hover:border-neon-purple/50 group-hover:text-neon-purple transition-all">
                <Layers size={20} />
              </div>
              <h3 className="text-lg font-medium text-white mb-3">2. Generate Layout</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                Our engine constructs a 3600x2400 Brutalist poster, optimizing spatial relationships for visual impact.
              </p>
            </div>

            {/* Step 3 */}
            <div className="p-8 border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] transition-all duration-500 group">
              <div className="w-12 h-12 rounded-full bg-charcoal border border-white/10 flex items-center justify-center mb-6 group-hover:border-green-400/50 group-hover:text-green-400 transition-all">
                <Download size={20} />
              </div>
              <h3 className="text-lg font-medium text-white mb-3">3. Imprint & Repeat</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                Download your board. View it daily to program your R.A.S. filters and align your subconscious actions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* --- SCIENCE SECTION --- */}
      <section className="py-32 relative">
        <div className="max-w-4xl mx-auto px-6">
          <div className="relative bg-gradient-to-b from-charcoal to-black border border-white/10 p-12 md:p-20 overflow-hidden">
            {/* Decorative grid line */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-20 bg-gradient-to-b from-neon-cyan to-transparent" />
            
            <div className="text-center mb-12">
              <div className="flex justify-center mb-6">
                <Brain className="text-gray-400" size={32} strokeWidth={1} />
              </div>
              <h2 className="text-3xl md:text-4xl font-serif text-white mb-6">
                The Science
              </h2>
              <p className="text-lg text-gray-400 font-light leading-relaxed max-w-2xl mx-auto">
                Your brain filters 99% of sensory input. By intentionally directing your focus through visual repetition, you physically alter your neural pathways to spot opportunities that align with your goals.
              </p>
            </div>

            <div className="text-center">
              <p className="text-xs font-mono text-neon-cyan uppercase tracking-widest">
                This is not magic. It is biology.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* --- REFINED CTA SECTION (Glassmorphic) --- */}
      <section className="py-32 px-6 relative">
        {/* Background Glow for CTA */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl h-64 bg-neon-cyan/5 blur-[120px] pointer-events-none" />

        <div className="max-w-5xl mx-auto">
          {/* Glassmorphic Card */}
          <div className="relative rounded-3xl border border-white/10 bg-white/[0.02] backdrop-blur-xl p-16 text-center overflow-hidden group hover:border-white/20 transition-colors duration-500">
            
            {/* Subtle internal shimmer */}
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.03] to-transparent translate-y-full group-hover:translate-y-[-100%] transition-transform duration-1000 ease-in-out pointer-events-none" />

            <h2 className="text-4xl md:text-6xl font-serif text-white mb-8 tracking-tight">
              2026 is waiting.
            </h2>
            
            <div className="flex flex-col md:flex-row items-center justify-center gap-6">
              <Link 
                href="/create"
                className="px-10 py-4 bg-white text-black font-bold tracking-widest uppercase hover:bg-neon-cyan transition-colors rounded-sm"
              >
                Create Yours 
              </Link>
              <span className="text-sm text-gray-500 font-mono uppercase tracking-widest">
                No Account Required
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="py-12 border-t border-white/5 bg-black">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6 text-xs font-mono text-gray-600">
          <p>© 2025 PROJECT MANIFEST</p>
          <div className="flex items-center gap-6">
            <span className="hover:text-white transition-colors cursor-pointer">Privacy</span>
            <span className="hover:text-white transition-colors cursor-pointer">Terms</span>
            <a 
              href="https://ooboo.xyz" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="hover:text-neon-cyan transition-colors"
            >
              Built by ooboo labs
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}