import { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, Play, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -150]);
  const rotate = useTransform(scrollY, [0, 500], [0, 45]);

  return (
    <section 
      ref={containerRef}
      className="relative min-h-screen flex items-center pt-24 pb-12 overflow-hidden bg-[#fdfaf6]"
    >
      {/* Premium Background Elements */}
      <div className="absolute inset-0 z-0">
        {/* Soft Mesh Gradients */}
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-red-200/30 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-orange-100/40 rounded-full blur-[120px]" />
        <div className="absolute top-[20%] right-[10%] w-[30%] h-[30%] bg-pink-100/30 rounded-full blur-[100px]" />
        
        {/* Subtle Grid Pattern */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
             style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* Left Content: Text & CTAs */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur-md border border-red-100 shadow-sm mb-8"
            >
              <Sparkles className="w-4 h-4 text-red-500" />
              <span className="text-xs font-bold uppercase tracking-wider text-gray-600">The Future of Snacking is Here</span>
            </motion.div>

            <h1 className="text-6xl md:text-7xl lg:text-8xl font-display font-black leading-[0.95] text-gray-900 mb-8 tracking-tight">
              Snack the <span className="text-red-600 relative inline-block">
                Future
                <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M0 5 Q 25 0, 50 5 T 100 5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="text-red-200" />
                </svg>
              </span> <br />
              with <span className="italic font-serif font-light">SnacksVerse</span>
            </h1>

            <p className="text-lg md:text-xl text-gray-600 font-medium leading-relaxed mb-12 max-w-lg">
              Experience a curated universe of authentic Indian flavors, 
              reimagined with a modern aesthetic. Premium quality, 
              delivered with a touch of magic.
            </p>

            <div className="flex flex-wrap items-center gap-6">
              <Link 
                to="/menu"
                className="group relative px-8 py-4 bg-red-600 text-white font-bold rounded-2xl overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-xl shadow-red-600/20"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                <span className="relative flex items-center gap-2">
                  Explore Snacks <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>

              <Link 
                to="/menu"
                className="group px-8 py-4 bg-white text-gray-900 font-bold rounded-2xl border border-gray-200 hover:border-red-200 hover:bg-red-50/30 transition-all flex items-center gap-2 shadow-sm"
              >
                <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center group-hover:bg-red-100 transition-colors">
                  <Play className="w-4 h-4 text-red-600 fill-red-600" />
                </div>
                Order Now
              </Link>
            </div>

            {/* Trust Badges */}
            <div className="mt-16 pt-8 border-t border-gray-100 flex items-center gap-8">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-gray-100 overflow-hidden">
                    <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="User" />
                  </div>
                ))}
              </div>
              <div>
                <p className="text-sm font-bold text-gray-900">10k+ Happy Snackers</p>
                <p className="text-xs text-gray-500 font-medium">Across India & Beyond</p>
              </div>
            </div>
          </motion.div>

          {/* Right Visuals: Floating Snacks */}
          <div className="relative h-[600px] lg:h-[700px]">
            <div className="absolute inset-0 flex items-center justify-center">
              
              {/* Main Visual Card */}
              <motion.div
                style={{ y: y1 }}
                className="relative z-20 w-[80%] aspect-[4/5] bg-white rounded-[48px] shadow-[0_40px_80px_-15px_rgba(0,0,0,0.1)] p-6 rotate-[-3deg] border border-gray-100 overflow-hidden group"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-red-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                <img 
                  src="https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&q=80&w=800" 
                  alt="Premium Samosas" 
                  className="w-full h-full object-cover rounded-[32px] transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                
                {/* Floating UI Element */}
                <motion.div 
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute bottom-10 -right-6 bg-white/90 backdrop-blur-xl p-4 rounded-3xl shadow-2xl border border-white/20 z-30"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-red-50 rounded-2xl flex items-center justify-center">
                      <Sparkles className="w-6 h-6 text-red-600" />
                    </div>
                    <div>
                      <p className="text-xs font-black text-gray-400 uppercase tracking-widest">Trending</p>
                      <p className="text-sm font-bold text-gray-900">Spicy Peri-Peri Mix</p>
                    </div>
                  </div>
                </motion.div>
              </motion.div>

              {/* Secondary Floating Elements */}
              <motion.div
                style={{ y: y2, rotate: rotate }}
                className="absolute top-[10%] -right-10 z-10 w-48 h-48 bg-white rounded-[32px] shadow-2xl p-3 rotate-12 border border-gray-50"
              >
                <img 
                  src="https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&q=80&w=400" 
                  alt="Chips" 
                  className="w-full h-full object-cover rounded-[24px]"
                  referrerPolicy="no-referrer"
                />
              </motion.div>

              <motion.div
                animate={{ 
                  y: [0, 20, 0],
                  rotate: [12, 8, 12]
                }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-[15%] -left-12 z-30 w-56 h-56 bg-white rounded-[40px] shadow-2xl p-4 rotate-12 border border-gray-50"
              >
                <img 
                  src="https://images.unsplash.com/photo-1585238342024-78d387f4a707?auto=format&fit=crop&q=80&w=400" 
                  alt="Nachos" 
                  className="w-full h-full object-cover rounded-[28px]"
                  referrerPolicy="no-referrer"
                />
              </motion.div>

              {/* Decorative Web3 Blobs */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-br from-red-100/20 via-transparent to-orange-100/20 rounded-full blur-[100px] -z-10" />
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Decorative Line */}
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />
    </section>
  );
}
