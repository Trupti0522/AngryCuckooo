import { Info, HelpCircle, Flame, Target, Compass, Sparkles } from 'lucide-react';

export default function About() {
  return (
    <div className="min-h-screen bg-[#87CEEB] dark:bg-slate-950 text-slate-800 dark:text-slate-200 font-sans py-10 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      
      {/* Visual background glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-orange-500/10 dark:bg-orange-500/5 rounded-full filter blur-3xl pointer-events-none"></div>

      <div className="max-w-4xl mx-auto space-y-10 relative z-10">
        
        {/* Title */}
        <div className="text-center space-y-2">
          <Info className="w-12 h-12 text-orange-600 dark:text-amber-400 mx-auto" />
          <h1 className="text-3xl sm:text-5xl font-black font-display text-slate-900 dark:text-white uppercase tracking-wider">
            About Angry Cuckoo
          </h1>
          <p className="text-slate-700 dark:text-slate-400 text-sm max-w-md mx-auto font-display font-bold">
            Discover the origins, mechanics, and top-tier tactics for the forest slingshot battles.
          </p>
        </div>

        {/* Narrative card */}
        <div className="bg-white/30 dark:bg-slate-900/50 glass dark:glass-dark border border-white/50 dark:border-slate-800/40 p-6 sm:p-8 rounded-3xl space-y-4 shadow-xl">
          <h2 className="text-xl sm:text-2xl font-black font-display text-slate-900 dark:text-white flex items-center gap-2">
            🌳 The Lore of the Sacred Forest
          </h2>
          <p className="text-sm leading-relaxed text-slate-800 dark:text-slate-300 font-medium">
            High up on the grand peaks of the Misty Mountains, a peaceful community of golden cuckoos guarded their sacred nesting grounds. But greed struck! A band of sneaky, egg-stealing squirrels built elaborate tower fortresses made of wooden crates, slippery glacial ice, and mountain boulders to block the nests and capture the eggs.
          </p>
          <p className="text-sm leading-relaxed text-slate-800 dark:text-slate-300 font-medium">
            Refusing to back down, the bravest Cuckoos built high-tension slingshot launchers! They pull themselves back and sling themselves directly at the enemy fortresses to crush cages, defeat the squirrels, and reclaim their golden nest summits to celebrate with the Ultimate High Five!
          </p>
        </div>

        {/* Slingshot mechanics cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          <div className="bg-white/20 dark:bg-slate-900/30 border border-white/30 dark:border-slate-800/30 p-6 rounded-2xl glass dark:glass-dark space-y-3">
            <h3 className="font-black font-display text-slate-900 dark:text-white flex items-center gap-1.5 text-base uppercase">
              <Target className="w-5 h-5 text-red-600 dark:text-red-400" /> Slingshot Physics
            </h3>
            <ul className="space-y-2 text-xs text-slate-800 dark:text-slate-300 leading-relaxed list-disc list-inside font-medium">
              <li>Click and hold your active Cuckoo inside the wooden prong.</li>
              <li>Drag backwards to set power tension and angle.</li>
              <li>Observe the white parabolic aiming dots to predict the flight trajectory.</li>
              <li>Release to launch the cuckoo towards target blocks!</li>
            </ul>
          </div>

          <div className="bg-white/20 dark:bg-slate-900/30 border border-white/30 dark:border-slate-800/30 p-6 rounded-2xl glass dark:glass-dark space-y-3">
            <h3 className="font-black font-display text-slate-900 dark:text-white flex items-center gap-1.5 text-base uppercase">
              <Flame className="w-5 h-5 text-orange-600 dark:text-orange-400" /> Special Cuckoo Abilities
            </h3>
            <ul className="space-y-2 text-xs text-slate-800 dark:text-slate-300 leading-relaxed list-disc list-inside font-medium">
              <li><strong>Red Cuckoo:</strong> Standard launcher. Tap mid-air for a quick horizontal forward boost!</li>
              <li><strong>Yellow Cuckoo:</strong> Speed specialist. Tap in-flight to initiate a super-sonic piercing boost! (Destroys wood).</li>
              <li><strong>Blue Cuckoo:</strong> Split master. Tap to split into three independent birds to sweep wide fields! (Crushes ice).</li>
              <li><strong>Black Bomb:</strong> Heavy demolishers. Tap or impact to trigger a screen-shaking explosive blast! (Shatters stone).</li>
            </ul>
          </div>

        </div>

        {/* Beginner Pro Tips */}
        <div className="bg-gradient-to-r from-orange-500/20 to-white/20 dark:from-orange-500/10 dark:to-slate-900/40 glass dark:glass-dark border border-orange-500/30 p-6 sm:p-8 rounded-3xl space-y-4 shadow-xl">
          <h2 className="text-xl sm:text-2xl font-black font-display text-slate-900 dark:text-white flex items-center gap-2">
            💡 Pro Slinger Guide (Beginner Tips)
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs text-slate-800 dark:text-slate-300">
            <div className="space-y-1.5 bg-white/40 dark:bg-slate-950/40 p-4 rounded-xl border border-white/40 dark:border-slate-800/40 font-medium">
              <h4 className="font-black font-display text-orange-700 dark:text-amber-400 uppercase tracking-wide">1. Exploit Foundations</h4>
              <p className="leading-relaxed">
                Rather than hitting the top blocks directly, aim for the narrow ice columns or wood supports at the very bottom. Toppling the base brings the entire structure down for massive combo scores!
              </p>
            </div>
            <div className="space-y-1.5 bg-white/40 dark:bg-slate-950/40 p-4 rounded-xl border border-white/40 dark:border-slate-800/40 font-medium">
              <h4 className="font-black font-display text-orange-700 dark:text-amber-400 uppercase tracking-wide">2. Timing Power Triggers</h4>
              <p className="leading-relaxed">
                Trigger your cuckoo's special powers right before impact. This ensures maximum velocity transfer, preventing premature bounciness off the block's surface!
              </p>
            </div>
            <div className="space-y-1.5 bg-white/40 dark:bg-slate-950/40 p-4 rounded-xl border border-white/40 dark:border-slate-800/40 font-medium">
              <h4 className="font-black font-display text-orange-700 dark:text-amber-400 uppercase tracking-wide">3. Grab the Collectibles</h4>
              <p className="leading-relaxed">
                Always target the floating gold coins and green gems positioned in levels. Gathering them provides instantaneous score boosts and funds custom outfits in the Shop!
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
