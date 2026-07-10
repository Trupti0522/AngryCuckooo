import { motion } from 'motion/react';
import { Play, ShieldAlert, Trophy, Flame, Swords, Compass } from 'lucide-react';

interface HomeProps {
  setActiveTab: (tab: string) => void;
  isLoggedIn: boolean;
}

export default function Home({ setActiveTab, isLoggedIn }: HomeProps) {
  return (
    <div className="relative min-h-screen bg-[#87CEEB] overflow-hidden font-sans">
      
      {/* Sun glow in top right */}
      <div className="absolute top-[-80px] right-[-80px] w-96 h-96 bg-yellow-300 rounded-full opacity-60 blur-3xl pointer-events-none"></div>

      {/* Background Mountain Peaks */}
      <div className="absolute bottom-0 left-0 w-full h-[50vh] pointer-events-none select-none z-0">
        <div className="mountain-peak absolute bottom-0 left-[-10%] w-[55%] h-full bg-[#334155] opacity-80"></div>
        <div className="mountain-peak absolute bottom-0 left-[15%] w-[65%] h-[115%] bg-[#475569]"></div>
        <div className="mountain-peak absolute bottom-0 right-[-10%] w-[50%] h-[95%] bg-[#1e293b] opacity-95"></div>
      </div>

      {/* Floating glass bar structures in background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute bottom-1/4 left-1/4 w-32 h-4 bg-white/30 glass rounded-full rotate-12"></div>
        <div className="absolute bottom-1/2 right-1/4 w-40 h-4 bg-white/30 glass rounded-full -rotate-6"></div>
        <div className="absolute top-1/4 left-1/3 w-28 h-4 bg-white/30 glass rounded-full rotate-45"></div>

        {/* Decorative Floating Clouds */}
        <motion.div 
          animate={{ x: ['-20%', '120%'] }}
          transition={{ duration: 45, repeat: Infinity, ease: 'linear' }}
          className="absolute top-12 left-0 text-white/50 text-7xl select-none"
        >
          ☁️
        </motion.div>
        <motion.div 
          animate={{ x: ['110%', '-20%'] }}
          transition={{ duration: 35, repeat: Infinity, ease: 'linear' }}
          className="absolute top-36 right-0 text-white/40 text-8xl select-none"
        >
          ☁️
        </motion.div>

        {/* Flying Birds */}
        <motion.div 
          animate={{ 
            x: ['-5%', '105%'], 
            y: [200, 150, 220, 180, 200]
          }}
          transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute text-3xl select-none"
        >
          🐦💨
        </motion.div>
      </div>

      {/* Floating Character Preview on Mountain Slopes */}
      <div className="absolute bottom-[25%] left-[10%] sm:left-[22%] z-10 pointer-events-none hidden md:block">
        <motion.div
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="w-16 h-16 bg-orange-500 cuckoo-char flex flex-col items-center justify-center shadow-2xl border-4 border-white transform -rotate-12"
        >
          <div className="flex gap-2 mb-1">
            <div className="w-2.5 h-2.5 bg-white rounded-full flex items-center justify-center">
              <div className="w-1 h-1 bg-black rounded-full"></div>
            </div>
            <div className="w-2.5 h-2.5 bg-white rounded-full flex items-center justify-center">
              <div className="w-1 h-1 bg-black rounded-full"></div>
            </div>
          </div>
          <div className="w-5 h-3.5 bg-yellow-400 rounded-sm"></div>
        </motion.div>
      </div>

      {/* Main Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-24 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: -25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-black bg-orange-500 text-white shadow-md uppercase tracking-widest font-display rotate-[-1deg]">
                🎯 Climb Higher. Reach the Summit!
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="text-5xl sm:text-7xl font-black tracking-tighter text-slate-900 leading-none font-display uppercase"
            >
              CLIMB HIGHER.<br/>
              <span className="text-orange-600 drop-shadow-md">
                REACH THE SUMMIT.
              </span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="space-y-4"
            >
              <p className="text-xl font-extrabold text-slate-800 bg-white/40 glass px-6 py-4 rounded-2xl border border-white/50 font-display shadow-md leading-snug max-w-2xl mx-auto lg:mx-0">
                "Earn the Ultimate High Five!" Slingshot brave cuckoos to topple tower barriers, retrieve stolen eggs, and beat all 5 mountain peak levels!
              </p>
            </motion.div>

            {/* Play CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.45 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-6 pt-4"
            >
              <button
                id="hero-play-btn"
                onClick={() => setActiveTab(isLoggedIn ? 'dashboard' : 'play')}
                className="w-full sm:w-auto px-10 py-5 rounded-2xl text-xl font-black uppercase tracking-wider btn-tactile-orange text-white shadow-lg flex items-center justify-center gap-2 cursor-pointer"
              >
                <Play className="w-5 h-5 fill-white stroke-white" />
                Play Now
              </button>

              {!isLoggedIn && (
                <button
                  id="hero-register-btn"
                  onClick={() => setActiveTab('register')}
                  className="w-full sm:w-auto px-10 py-5 rounded-2xl text-lg font-black uppercase tracking-wider bg-[#334155] hover:bg-[#475569] text-white border-2 border-[#1e293b] hover:border-[#334155] btn-tactile-slate transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  Create Account
                </button>
              )}
            </motion.div>
          </div>

          {/* Right Graphical Column (Animated slingshot/mountain layout) */}
          <div className="lg:col-span-5 flex justify-center relative min-h-[350px] lg:min-h-[450px]">
            {/* Background Mountains */}
            <div className="absolute bottom-0 w-full h-44 bg-slate-900/40 rounded-t-full filter blur-xl"></div>
            
            {/* The Slingshot Graphic */}
            <motion.div
              initial={{ scale: 0.7, rotate: -15, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              transition={{ type: "spring", stiffness: 100, damping: 15 }}
              className="relative z-20 flex flex-col items-center justify-center"
            >
              {/* Giant wooden slingshot graphic */}
              <div className="w-16 h-36 border-4 border-[#334155] rounded-b-xl border-t-0 flex justify-between relative bg-white/25 glass">
                <div className="w-4 h-8 bg-[#334155] absolute -top-8 left-0 rounded-t-md"></div>
                <div className="w-4 h-8 bg-[#334155] absolute -top-8 right-0 rounded-t-md"></div>
                {/* Slingshot rubber bands */}
                <div className="absolute top-0 left-1 right-1 h-1.5 bg-orange-600 rounded"></div>
              </div>
              
              {/* Angry Cuckoo nesting inside slingshot */}
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-12 text-6xl cursor-pointer select-none filter drop-shadow-md"
              >
                😡🐦
              </motion.div>

              {/* Targets waiting to be smashed */}
              <motion.div
                animate={{ rotate: [-5, 5, -5] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -right-24 bottom-12 text-5xl bg-white/40 backdrop-blur-sm p-3 rounded-2xl border border-white/50 shadow-md"
              >
                🐿️🏰
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Decorative Ground Layer with grass & hills */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-emerald-800 to-emerald-700 flex items-end">
        <div className="w-full flex justify-around text-3xl opacity-35 select-none pb-2">
          <span>🌲</span>
          <span>🌳</span>
          <span>🌱</span>
          <span>🌲</span>
          <span>🌳</span>
          <span>🌱</span>
          <span>🌲</span>
        </div>
      </div>

      {/* Feature Bento Grid Section (Smooth scroll target) */}
      <section className="bg-[#1e293b] text-white py-20 relative z-20 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-5xl font-black font-display uppercase text-orange-500 tracking-tight">
              Sling. Demolish. Conquer.
            </h2>
            <p className="text-slate-300 font-display font-bold mt-4 text-lg">
              High-velocity cuckoo slingshot action meets durable block physics towers!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 bg-slate-800/40 glass-dark rounded-2xl border border-white/10 hover:border-orange-500/50 transition-colors group">
              <div className="w-14 h-14 rounded-2xl bg-orange-500/20 text-orange-400 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-inner">
                <Swords className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-black font-display uppercase tracking-tight mb-3">Simulated Physics</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Aim your slingshot, adjust tension, and watch blocks fracture, tumble, and smash based on real-time gravity and kinematic calculations.
              </p>
            </div>

            <div className="p-8 bg-slate-800/40 glass-dark rounded-2xl border border-white/10 hover:border-orange-500/50 transition-colors group">
              <div className="w-14 h-14 rounded-2xl bg-yellow-500/20 text-yellow-400 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-inner">
                <Flame className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-black font-display uppercase tracking-tight mb-3">Cuckoo Powers</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Tap mid-air to trigger special abilities! Gain rocket speed-boost, split into three separate birds, or detonate the explosive bomb cuckoo!
              </p>
            </div>

            <div className="p-8 bg-slate-800/40 glass-dark rounded-2xl border border-white/10 hover:border-orange-500/50 transition-colors group">
              <div className="w-14 h-14 rounded-2xl bg-orange-500 text-white flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg shadow-orange-500/10">
                <Trophy className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-black font-display uppercase tracking-tight mb-3">Wardrobe & Gear</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Collect shiny gold coins in every level, complete trial achievements, and visit the Shop to dress your bird in custom hats and particle trails.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
