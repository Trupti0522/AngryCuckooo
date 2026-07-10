import React from 'react';
import { Play, Coins, Calendar, Trophy, Zap, AlertCircle, ArrowRight, ShieldCheck, RefreshCw } from 'lucide-react';
import { UserProfile } from '../types';
import { gameStore } from '../lib/gameStore';

interface DashboardProps {
  user: UserProfile;
  onUpdateUser: (profile: UserProfile) => void;
  setActiveTab: (tab: string) => void;
}

export default function Dashboard({ user, onUpdateUser, setActiveTab }: DashboardProps) {
  const [claimStatus, setClaimStatus] = React.useState<{ message: string; type: 'success' | 'error' | null }>({ message: '', type: null });

  const handleClaimDaily = () => {
    const result = gameStore.claimDailyReward();
    if (result.success) {
      setClaimStatus({
        message: `Hooray! Claimed daily bounty: +${result.coins} Coins & +${result.gems} Gems! Streak level ${user.streak + 1}!`,
        type: 'success'
      });
      // reload profile state
      onUpdateUser(gameStore.getUserProfile());
    } else {
      setClaimStatus({
        message: "You have already claimed today's nest reward! Fly back in tomorrow.",
        type: 'error'
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#87CEEB] dark:bg-slate-950 text-slate-800 dark:text-slate-200 font-sans py-10 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      
      {/* Visual backdrops */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/10 dark:bg-amber-500/5 rounded-full filter blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-white/5 dark:bg-red-600/5 rounded-full filter blur-[120px] pointer-events-none"></div>
 
      <div className="max-w-7xl mx-auto space-y-8 relative z-10">
        
        {/* Header Greeting Bar */}
        <div className="bg-white/30 dark:bg-slate-900/60 glass dark:glass-dark border border-white/50 dark:border-slate-800/80 p-6 sm:p-8 rounded-3xl flex flex-col md:flex-row justify-between items-start md:items-center gap-6 shadow-xl animate-fade-in">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-4xl">👋</span>
              <h1 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-slate-900 dark:text-white font-display">
                Welcome, <span className="bg-gradient-to-r from-orange-600 to-amber-500 bg-clip-text text-transparent font-black">{user.fullName}</span>!
              </h1>
            </div>
            <p className="text-slate-700 dark:text-slate-400 text-sm font-semibold">
              Your slingshot is calibrated and <span className="text-xl">{user.avatar}</span> is ready to demolish towers.
            </p>
          </div>
 
          <div className="flex gap-4">
            <button
              id="dashboard-play-btn"
              onClick={() => setActiveTab('play')}
              className="px-6 py-3.5 btn-tactile-orange text-white font-black uppercase rounded-2xl flex items-center gap-2 cursor-pointer transition-all"
            >
              <Play className="w-5 h-5 fill-white stroke-white" />
              Start Climbing
            </button>
            <button
              id="dashboard-shop-btn"
              onClick={() => setActiveTab('shop')}
              className="px-5 py-3.5 bg-[#334155] hover:bg-[#475569] border-2 border-[#1e293b] text-white font-black uppercase rounded-2xl btn-tactile-slate transition-all cursor-pointer"
            >
              Shop Outfits
            </button>
          </div>
        </div>
 
        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Current Level Card */}
          <div className="bg-white/30 dark:bg-slate-900/40 glass dark:glass-dark border border-white/50 dark:border-slate-800/80 p-6 rounded-2xl flex items-center justify-between group hover:border-white/60 dark:hover:border-slate-700 shadow-sm transition-colors">
            <div className="space-y-1">
              <span className="text-slate-700 dark:text-slate-500 text-xs font-black uppercase tracking-wider font-display block">Current Peak</span>
              <p className="text-3xl font-black text-slate-900 dark:text-white">Level {user.level}</p>
              <p className="text-xs text-orange-600 dark:text-amber-400 font-bold">Next unlock ready</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-white/60 dark:bg-slate-950 border border-white/40 dark:border-slate-800/60 flex items-center justify-center text-orange-600 dark:text-amber-400 font-black font-display text-sm">
              LVL
            </div>
          </div>
 
          {/* Best Score Card */}
          <div className="bg-white/30 dark:bg-slate-900/40 glass dark:glass-dark border border-white/50 dark:border-slate-800/80 p-6 rounded-2xl flex items-center justify-between group hover:border-white/60 dark:hover:border-slate-700 shadow-sm transition-colors">
            <div className="space-y-1">
              <span className="text-slate-700 dark:text-slate-500 text-xs font-black uppercase tracking-wider font-display block">Personal Best</span>
              <p className="text-3xl font-black text-slate-900 dark:text-white">{user.bestScore}</p>
              <p className="text-xs text-slate-600 dark:text-slate-400 font-semibold">Highest Score reached</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-white/60 dark:bg-slate-950 border border-white/40 dark:border-slate-800/60 flex items-center justify-center text-orange-600 dark:text-amber-400 shadow-sm">
              <Trophy className="w-6 h-6" />
            </div>
          </div>
 
          {/* Coins Earned Card */}
          <div className="bg-white/30 dark:bg-slate-900/40 glass dark:glass-dark border border-white/50 dark:border-slate-800/80 p-6 rounded-2xl flex items-center justify-between group hover:border-white/60 dark:hover:border-slate-700 shadow-sm transition-colors">
            <div className="space-y-1">
              <span className="text-slate-700 dark:text-slate-500 text-xs font-black uppercase tracking-wider font-display block">Total Coins</span>
              <p className="text-3xl font-black text-orange-600 dark:text-yellow-400">{user.totalCoins}</p>
              <p className="text-xs text-slate-600 dark:text-slate-400 font-semibold">Spend in Outfitters store</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-white/60 dark:bg-slate-950 border border-white/40 dark:border-slate-800/60 flex items-center justify-center text-orange-500 dark:text-yellow-400 shadow-sm">
              <Coins className="w-6 h-6" />
            </div>
          </div>
 
          {/* Gems / Streak Card */}
          <div className="bg-white/30 dark:bg-slate-900/40 glass dark:glass-dark border border-white/50 dark:border-slate-800/80 p-6 rounded-2xl flex items-center justify-between group hover:border-white/60 dark:hover:border-slate-700 shadow-sm transition-colors">
            <div className="space-y-1">
              <span className="text-slate-700 dark:text-slate-500 text-xs font-black uppercase tracking-wider font-display block">Daily Streak</span>
              <p className="text-3xl font-black text-emerald-700 dark:text-emerald-400">{user.streak} Days</p>
              <p className="text-xs text-slate-600 dark:text-slate-400 font-semibold">Claim daily for bonuses</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-white/60 dark:bg-slate-950 border border-white/40 dark:border-slate-800/60 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shadow-sm">
              <Calendar className="w-6 h-6" />
            </div>
          </div>
        </div>
 
        {/* Play Menu and Daily Rewards Side-by-Side */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Daily Reward Claim Card (Left 5 cols) */}
          <div className="lg:col-span-5 bg-white/30 dark:bg-slate-900/60 glass dark:glass-dark border border-white/50 dark:border-slate-800/80 p-6 rounded-3xl space-y-6 flex flex-col justify-between shadow-xl">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <span className="text-2xl">🎁</span>
                <h2 className="text-xl font-black uppercase tracking-tight text-slate-900 dark:text-white font-display">Daily Nest Bounty</h2>
              </div>
              <p className="text-slate-700 dark:text-slate-400 text-sm font-medium">
                Claim your rewards daily to build your login streak. More consecutive days mean larger gold bonuses!
              </p>
 
              {/* Reward values */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="bg-white/60 dark:bg-slate-950 p-4 rounded-xl border border-white/50 dark:border-slate-800 text-center shadow-inner">
                  <span className="text-slate-700 dark:text-slate-500 text-xs font-black uppercase tracking-wider font-display block">Coins Bounty</span>
                  <p className="text-2xl font-black text-orange-500 dark:text-yellow-400 mt-1">+{100 + (user.streak * 20)}</p>
                </div>
                <div className="bg-white/60 dark:bg-slate-950 p-4 rounded-xl border border-white/50 dark:border-slate-800 text-center shadow-inner">
                  <span className="text-slate-700 dark:text-slate-500 text-xs font-black uppercase tracking-wider font-display block">Gems Bounty</span>
                  <p className="text-2xl font-black text-emerald-600 dark:text-emerald-400 mt-1">+{1 + (user.streak % 3 === 0 ? 1 : 0)}</p>
                </div>
              </div>
            </div>
 
            <div className="space-y-4">
              {/* Trigger message */}
              {claimStatus.message && (
                <div className={`p-3 rounded-xl text-xs font-bold flex items-center gap-2 ${
                  claimStatus.type === 'success' 
                    ? 'bg-emerald-500/10 border border-emerald-500/30 text-emerald-850 dark:text-emerald-300'
                    : 'bg-orange-500/10 border border-orange-500/30 text-orange-850 dark:text-amber-300'
                }`}>
                  <AlertCircle className="w-4 h-4 shrink-0 text-orange-600 dark:text-amber-400" />
                  <span>{claimStatus.message}</span>
                </div>
              )}
 
              <button
                id="claim-reward-btn"
                onClick={handleClaimDaily}
                className="w-full py-3.5 bg-[#334155] hover:bg-[#475569] border-2 border-[#1e293b] text-white font-black uppercase rounded-xl btn-tactile-slate transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <Calendar className="w-5 h-5 text-orange-400" />
                Claim Nest Reward
              </button>
            </div>
          </div>
 
          {/* Quick Play & Levels Overview (Right 7 cols) */}
          <div className="lg:col-span-7 bg-white/30 dark:bg-slate-900/60 glass dark:glass-dark border border-white/50 dark:border-slate-800/80 p-6 rounded-3xl space-y-6 shadow-xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-orange-600 dark:text-amber-500" />
                <h2 className="text-xl font-black uppercase tracking-tight text-slate-900 dark:text-white font-display">Mountain Trailheads</h2>
              </div>
              <button
                onClick={() => setActiveTab('play')}
                className="text-xs text-orange-600 dark:text-amber-400 font-black uppercase tracking-wider font-display hover:underline flex items-center gap-0.5 cursor-pointer"
              >
                View all trails <ArrowRight className="w-3 h-3" />
              </button>
            </div>
 
            <p className="text-slate-700 dark:text-slate-400 text-sm font-medium">
              Each trailhead represents a higher peak with custom tower layouts and wind challenges. Earn high-five status by scoring above target thresholds!
            </p>
 
            {/* Level trailheads preview */}
            <div className="space-y-3.5">
              <div className="flex items-center justify-between p-4 bg-white/60 dark:bg-slate-950 rounded-xl border border-white/50 dark:border-slate-800 hover:border-white/80 dark:hover:border-slate-700 shadow-sm transition-all">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">🌲</span>
                  <div>
                    <h4 className="font-black text-slate-900 dark:text-white text-sm uppercase tracking-wider font-display">Beginner Trail</h4>
                    <p className="text-xs text-slate-700 dark:text-slate-400 font-semibold">Difficulty: Easy • Target: 1,200</p>
                  </div>
                </div>
                <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20 font-black uppercase tracking-wider">
                  Unlocked
                </span>
              </div>
 
              <div className="flex items-center justify-between p-4 bg-white/60 dark:bg-slate-950 rounded-xl border border-white/50 dark:border-slate-800 hover:border-white/80 dark:hover:border-slate-700 shadow-sm transition-all">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">🏔️</span>
                  <div>
                    <h4 className="font-black text-slate-900 dark:text-white text-sm uppercase tracking-wider font-display">Rocky Path</h4>
                    <p className="text-xs text-slate-700 dark:text-slate-400 font-semibold">Difficulty: Medium • Target: 2,500</p>
                  </div>
                </div>
                {user.level >= 2 ? (
                  <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20 font-black uppercase tracking-wider">
                    Unlocked
                  </span>
                ) : (
                  <span className="text-xs px-2.5 py-1 rounded-full bg-slate-300 dark:bg-slate-900 text-slate-600 dark:text-slate-500 border border-slate-400 dark:border-slate-800 font-black uppercase tracking-wider">
                    Locked
                  </span>
                )}
              </div>
 
              <div className="flex items-center justify-between p-4 bg-white/60 dark:bg-slate-950 rounded-xl border border-white/50 dark:border-slate-800 hover:border-white/80 dark:hover:border-slate-700 shadow-sm transition-all">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">❄️</span>
                  <div>
                    <h4 className="font-black text-slate-900 dark:text-white text-sm uppercase tracking-wider font-display">Snow Mountain</h4>
                    <p className="text-xs text-slate-700 dark:text-slate-400 font-semibold">Difficulty: Hard • Target: 4,000</p>
                  </div>
                </div>
                {user.level >= 3 ? (
                  <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20 font-black uppercase tracking-wider">
                    Unlocked
                  </span>
                ) : (
                  <span className="text-xs px-2.5 py-1 rounded-full bg-slate-300 dark:bg-slate-900 text-slate-600 dark:text-slate-500 border border-slate-400 dark:border-slate-800 font-black uppercase tracking-wider">
                    Locked
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
