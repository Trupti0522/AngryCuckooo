import { Award, Target, Sparkles, Coins, Crown, Flame, Hammer, ShoppingBag, ShieldCheck } from 'lucide-react';
import { Achievement } from '../types';

interface AchievementsProps {
  achievements: Achievement[];
}

export default function Achievements({ achievements }: AchievementsProps) {
  
  // Icon selector map
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Hammer': return <Hammer className="w-6 h-6 text-orange-600 dark:text-red-400" />;
      case 'Target': return <Target className="w-6 h-6 text-orange-500 dark:text-amber-400" />;
      case 'Coins': return <Coins className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />;
      case 'Award': return <Award className="w-6 h-6 text-blue-600 dark:text-blue-400" />;
      case 'Crown': return <Crown className="w-6 h-6 text-purple-600 dark:text-purple-400" />;
      case 'ShoppingBag': return <ShoppingBag className="w-6 h-6 text-pink-600 dark:text-pink-400" />;
      default: return <Award className="w-6 h-6 text-orange-500 dark:text-amber-500" />;
    }
  };

  return (
    <div className="min-h-screen bg-[#87CEEB] dark:bg-slate-950 text-slate-800 dark:text-slate-200 font-sans py-10 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      
      {/* Decorative gradients */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-orange-500/10 dark:bg-purple-500/5 rounded-full filter blur-3xl pointer-events-none"></div>

      <div className="max-w-4xl mx-auto space-y-8 relative z-10">
        
        {/* Title */}
        <div className="text-center space-y-2">
          <span className="text-5xl">🏅</span>
          <h1 className="text-3xl sm:text-5xl font-black font-display text-slate-900 dark:text-white uppercase tracking-wider">
            Slinger Accolades
          </h1>
          <p className="text-slate-700 dark:text-slate-400 text-sm max-w-md mx-auto font-display font-bold">
            Complete milestones to earn mountain badges and collect additional gold coin payouts!
          </p>
        </div>

        {/* Overview Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          <div className="bg-white/30 dark:bg-slate-900/40 glass dark:glass-dark p-4 rounded-2xl border border-white/50 dark:border-slate-800 text-center shadow-md">
            <span className="text-slate-700 dark:text-slate-500 text-xs font-black uppercase font-display">Total Achievements</span>
            <span className="text-3xl font-black text-slate-900 dark:text-white font-display block mt-1">{achievements.length}</span>
          </div>
          <div className="bg-white/30 dark:bg-slate-900/40 glass dark:glass-dark p-4 rounded-2xl border border-white/50 dark:border-slate-800 text-center shadow-md">
            <span className="text-slate-700 dark:text-slate-500 text-xs font-black uppercase font-display">Unlocked Badges</span>
            <span className="text-3xl font-black text-emerald-600 dark:text-emerald-400 font-display block mt-1">
              {achievements.filter(a => a.completed).length}
            </span>
          </div>
          <div className="bg-white/30 dark:bg-slate-900/40 glass dark:glass-dark p-4 rounded-2xl border border-white/50 dark:border-slate-800 text-center col-span-2 sm:col-span-1 shadow-md">
            <span className="text-slate-700 dark:text-slate-500 text-xs font-black uppercase font-display">Accolade Gold Earned</span>
            <span className="text-3xl font-black text-orange-600 dark:text-yellow-400 font-display block mt-1">
              {achievements.filter(a => a.completed).reduce((sum, a) => sum + a.rewardCoins, 0)}
            </span>
          </div>
        </div>

        {/* Accolades List */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {achievements.map((item) => {
            const percent = Math.min(100, Math.round((item.currentProgress / item.maxProgress) * 100));
            return (
              <div 
                key={item.id} 
                id={`achievement-card-${item.id}`}
                className={`p-6 rounded-3xl border transition-all flex gap-4 items-start shadow-md ${
                  item.completed 
                    ? 'bg-white/50 dark:bg-slate-900/70 glass dark:glass-dark border-emerald-500 dark:border-emerald-500/40 shadow-lg shadow-emerald-500/10' 
                    : 'bg-white/20 dark:bg-slate-900/30 glass dark:glass-dark border-white/40 dark:border-slate-800/50'
                }`}
              >
                {/* Visual Badge Frame */}
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 border relative ${
                  item.completed 
                    ? 'bg-emerald-500/10 border-emerald-500/40 shadow-inner' 
                    : 'bg-white/30 dark:bg-slate-950 border-white/50 dark:border-slate-850'
                }`}>
                  {getIcon(item.iconName)}
                  {item.completed && (
                    <span className="absolute -bottom-1 -right-1 bg-emerald-500 text-slate-950 rounded-full p-0.5">
                      <ShieldCheck className="w-3.5 h-3.5 fill-slate-950" />
                    </span>
                  )}
                </div>

                {/* Accolade info & progress bar */}
                <div className="space-y-2.5 w-full">
                  <div>
                    <div className="flex justify-between items-start">
                      <h3 className={`font-black font-display text-sm uppercase ${item.completed ? 'text-emerald-700 dark:text-emerald-400' : 'text-slate-900 dark:text-white'}`}>
                        {item.title}
                      </h3>
                      <span className="text-xs text-orange-600 dark:text-yellow-400 font-black font-mono flex items-center gap-0.5 shrink-0">
                        +{item.rewardCoins}
                        <Coins className="w-3 h-3 text-orange-600 dark:text-yellow-500" />
                      </span>
                    </div>
                    <p className="text-xs text-slate-800 dark:text-slate-300 mt-0.5 font-medium leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  {/* Progress slide */}
                  <div className="space-y-1">
                    <div className="flex justify-between items-center text-[10px] font-mono font-black">
                      <span className="text-slate-600 dark:text-slate-500">Progress</span>
                      <span className={item.completed ? 'text-emerald-700 dark:text-emerald-400' : 'text-slate-700 dark:text-slate-400'}>
                        {item.currentProgress} / {item.maxProgress} ({percent}%)
                      </span>
                    </div>
                    <div className="w-full h-2.5 bg-white/40 dark:bg-slate-950 rounded-full overflow-hidden border border-white/60 dark:border-slate-800/40 shadow-inner">
                      <div 
                        className={`h-full transition-all duration-500 ${
                          item.completed ? 'bg-emerald-500' : 'bg-orange-500'
                        }`}
                        style={{ width: `${percent}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
