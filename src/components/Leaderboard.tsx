import React from 'react';
import { Trophy, Search, Coins, ArrowUp, Calendar, Zap, Medal } from 'lucide-react';

interface LeaderboardProps {
  currentUsername: string;
}

interface LeaderboardUser {
  rank: number;
  username: string;
  bestScore: number;
  highestAltitude: number;
  coinsEarned: number;
  levelsCompleted: number;
  avatar: string;
}

export default function Leaderboard({ currentUsername }: LeaderboardProps) {
  const [filter, setFilter] = React.useState<'daily' | 'weekly' | 'monthly' | 'all_time'>('all_time');
  const [searchTerm, setSearchTerm] = React.useState('');

  // Sample seed data representing other top cuckoo slingers
  const leaderboardData: Record<'daily' | 'weekly' | 'monthly' | 'all_time', LeaderboardUser[]> = {
    daily: [
      { rank: 1, username: "SlingKing", bestScore: 9200, highestAltitude: 450, coinsEarned: 1200, levelsCompleted: 5, avatar: "👑" },
      { rank: 2, username: "EggProtector", bestScore: 8850, highestAltitude: 420, coinsEarned: 950, levelsCompleted: 5, avatar: "🪶" },
      { rank: 3, username: "CuckooSpeed", bestScore: 7900, highestAltitude: 390, coinsEarned: 880, levelsCompleted: 4, avatar: "😎" },
      { rank: 4, username: currentUsername || "AngrySlinger", bestScore: 5400, highestAltitude: 280, coinsEarned: 450, levelsCompleted: 3, avatar: "🐦" },
      { rank: 5, username: "TowerWrecker", bestScore: 4900, highestAltitude: 220, coinsEarned: 350, levelsCompleted: 2, avatar: "🤠" }
    ],
    weekly: [
      { rank: 1, username: "SkyHigh", bestScore: 12400, highestAltitude: 520, coinsEarned: 2400, levelsCompleted: 5, avatar: "🧙" },
      { rank: 2, username: "SlingKing", bestScore: 11800, highestAltitude: 490, coinsEarned: 2100, levelsCompleted: 5, avatar: "👑" },
      { rank: 3, username: "EagleEye", bestScore: 9950, highestAltitude: 440, coinsEarned: 1800, levelsCompleted: 5, avatar: "🦅" },
      { rank: 4, username: "EggProtector", bestScore: 9200, highestAltitude: 430, coinsEarned: 1400, levelsCompleted: 4, avatar: "🪶" },
      { rank: 5, username: currentUsername || "AngrySlinger", bestScore: 6800, highestAltitude: 320, coinsEarned: 750, levelsCompleted: 3, avatar: "🐦" }
    ],
    monthly: [
      { rank: 1, username: "SummitChampion", bestScore: 18500, highestAltitude: 610, coinsEarned: 4500, levelsCompleted: 5, avatar: "🦖" },
      { rank: 2, username: "SkyHigh", bestScore: 15600, highestAltitude: 550, coinsEarned: 3800, levelsCompleted: 5, avatar: "🧙" },
      { rank: 3, username: "SlingKing", bestScore: 14300, highestAltitude: 510, coinsEarned: 3200, levelsCompleted: 5, avatar: "👑" },
      { rank: 4, username: "ForestSentinel", bestScore: 11200, highestAltitude: 480, coinsEarned: 2600, levelsCompleted: 5, avatar: "🐼" },
      { rank: 5, username: currentUsername || "AngrySlinger", bestScore: 7400, highestAltitude: 360, coinsEarned: 1200, levelsCompleted: 3, avatar: "🐦" }
    ],
    all_time: [
      { rank: 1, username: "SummitChampion", bestScore: 24800, highestAltitude: 720, coinsEarned: 8900, levelsCompleted: 5, avatar: "🦖" },
      { rank: 2, username: "SkyHigh", bestScore: 21000, highestAltitude: 680, coinsEarned: 7400, levelsCompleted: 5, avatar: "🧙" },
      { rank: 3, username: "SlingKing", bestScore: 19400, highestAltitude: 640, coinsEarned: 6500, levelsCompleted: 5, avatar: "👑" },
      { rank: 4, username: "FalconAim", bestScore: 17500, highestAltitude: 590, coinsEarned: 5200, levelsCompleted: 5, avatar: "🦅" },
      { rank: 5, username: "EggProtector", bestScore: 14500, highestAltitude: 510, coinsEarned: 4200, levelsCompleted: 5, avatar: "🪶" },
      { rank: 6, username: currentUsername || "AngrySlinger", bestScore: 7800, highestAltitude: 380, coinsEarned: 1800, levelsCompleted: 3, avatar: "🐦" }
    ]
  };

  const currentLeaderboard = leaderboardData[filter];

  const filteredLeaderboard = currentLeaderboard.filter(user =>
    user.username.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#87CEEB] dark:bg-slate-950 text-slate-800 dark:text-slate-200 font-sans py-10 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      
      {/* Decorative glows */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-orange-500/10 dark:bg-amber-500/5 rounded-full filter blur-3xl pointer-events-none"></div>

      <div className="max-w-4xl mx-auto space-y-8 relative z-10">
        
        {/* Header Title */}
        <div className="text-center space-y-2">
          <span className="text-5xl">🏆</span>
          <h1 className="text-3xl sm:text-5xl font-black font-display text-slate-900 dark:text-white uppercase tracking-widest">
            Slinger Hall of Fame
          </h1>
          <p className="text-slate-700 dark:text-slate-400 text-sm max-w-lg mx-auto font-display font-bold">
            These are the top cuckoo catapult specialists who have conquered block fortresses and climbed the highest!
          </p>
        </div>

        {/* Filter Controls & Search */}
        <div className="bg-white/30 dark:bg-slate-900/60 glass dark:glass-dark border border-white/50 dark:border-slate-800/80 p-5 rounded-3xl flex flex-col md:flex-row gap-4 items-center justify-between shadow-xl">
          
          {/* Period Tabs */}
          <div className="flex bg-white/40 dark:bg-slate-950/80 p-1.5 rounded-2xl border border-white/50 dark:border-slate-800 w-full md:w-auto overflow-x-auto gap-2 shadow-inner">
            {(['daily', 'weekly', 'monthly', 'all_time'] as const).map((period) => (
              <button
                key={period}
                onClick={() => setFilter(period)}
                className={`px-4 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider whitespace-nowrap transition-all cursor-pointer font-display ${
                  filter === period
                    ? 'bg-orange-500 text-white shadow-md btn-tactile-orange border-b-2 border-orange-750'
                    : 'text-slate-700 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white'
                }`}
              >
                {period.replace('_', ' ')}
              </button>
            ))}
          </div>

          {/* Search bar */}
          <div className="relative w-full md:w-64">
            <Search className="absolute left-3.5 top-3 w-4.5 h-4.5 text-slate-600 dark:text-slate-400" />
            <input
              type="text"
              placeholder="Search slinger..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white/55 dark:bg-slate-950/80 border border-white/60 dark:border-slate-800 focus:border-orange-500 dark:focus:border-amber-500 focus:outline-none rounded-xl pl-10 pr-4 py-2.5 text-xs text-slate-900 dark:text-white font-medium shadow-inner"
            />
          </div>
        </div>

        {/* Podium/Top 3 Cards (Hidden when searching) */}
        {!searchTerm && filteredLeaderboard.length >= 3 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end pt-4">
            
            {/* 2nd Place */}
            {filteredLeaderboard[1] && (
              <div className="bg-white/20 dark:bg-slate-900/40 glass dark:glass-dark border border-white/30 dark:border-slate-800 p-6 rounded-2xl text-center flex flex-col items-center order-2 md:order-1 relative shadow-md">
                <div className="absolute -top-4 w-8 h-8 rounded-full bg-slate-500 text-white flex items-center justify-center font-black text-sm shadow">2</div>
                <span className="text-4xl">{filteredLeaderboard[1].avatar}</span>
                <h3 className="font-black mt-2 text-slate-900 dark:text-white uppercase tracking-tight font-display">{filteredLeaderboard[1].username}</h3>
                <p className="text-xs text-slate-700 dark:text-slate-400 mt-0.5 font-mono font-bold">Score: {filteredLeaderboard[1].bestScore}</p>
                <div className="mt-3 flex items-center gap-1.5 bg-white/50 dark:bg-slate-950 px-3 py-1 rounded-full text-[11px] text-slate-800 dark:text-slate-300 font-bold border border-white/60 dark:border-slate-800">
                  <Coins className="w-3.5 h-3.5 text-orange-500 dark:text-yellow-500" />
                  <span>{filteredLeaderboard[1].coinsEarned} Earned</span>
                </div>
              </div>
            )}

            {/* 1st Place */}
            {filteredLeaderboard[0] && (
              <div className="bg-gradient-to-b from-orange-500/20 to-white/40 dark:from-orange-500/10 dark:to-slate-900/60 glass dark:glass-dark border border-orange-500/30 p-8 rounded-3xl text-center flex flex-col items-center order-1 md:order-2 relative shadow-xl md:-translate-y-4">
                <div className="absolute -top-5 w-10 h-10 rounded-full bg-orange-500 text-white flex items-center justify-center font-black text-base shadow-lg shadow-orange-500/20">👑</div>
                <span className="text-5xl">{filteredLeaderboard[0].avatar}</span>
                <h3 className="font-black mt-2 text-slate-900 dark:text-white text-lg uppercase tracking-tight font-display">{filteredLeaderboard[0].username}</h3>
                <p className="text-sm text-orange-600 dark:text-yellow-400 font-black font-mono">Score: {filteredLeaderboard[0].bestScore}</p>
                <div className="mt-3 flex items-center gap-1.5 bg-white/50 dark:bg-slate-950 px-4 py-1.5 rounded-full text-xs text-orange-700 dark:text-amber-300 font-black border border-white/60 dark:border-amber-500/20 shadow-sm">
                  <Coins className="w-4 h-4 text-orange-500 dark:text-yellow-500" />
                  <span>{filteredLeaderboard[0].coinsEarned} Earned</span>
                </div>
              </div>
            )}

            {/* 3rd Place */}
            {filteredLeaderboard[2] && (
              <div className="bg-white/20 dark:bg-slate-900/40 glass dark:glass-dark border border-white/30 dark:border-slate-800 p-6 rounded-2xl text-center flex flex-col items-center order-3 md:order-3 relative shadow-md">
                <div className="absolute -top-4 w-8 h-8 rounded-full bg-amber-700 text-amber-100 flex items-center justify-center font-black text-sm shadow">3</div>
                <span className="text-4xl">{filteredLeaderboard[2].avatar}</span>
                <h3 className="font-black mt-2 text-slate-900 dark:text-white uppercase tracking-tight font-display">{filteredLeaderboard[2].username}</h3>
                <p className="text-xs text-slate-700 dark:text-slate-400 mt-0.5 font-mono font-bold">Score: {filteredLeaderboard[2].bestScore}</p>
                <div className="mt-3 flex items-center gap-1.5 bg-white/50 dark:bg-slate-950 px-3 py-1 rounded-full text-[11px] text-slate-800 dark:text-slate-300 font-bold border border-white/60 dark:border-slate-800">
                  <Coins className="w-3.5 h-3.5 text-orange-500 dark:text-yellow-500" />
                  <span>{filteredLeaderboard[2].coinsEarned} Earned</span>
                </div>
              </div>
            )}

          </div>
        )}

        {/* Full Leaderboard Table */}
        <div className="bg-white/30 dark:bg-slate-900/60 glass dark:glass-dark border border-white/50 dark:border-slate-800 rounded-3xl overflow-hidden shadow-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/40 dark:border-slate-800/80 bg-white/40 dark:bg-slate-950/40 text-slate-700 dark:text-slate-400 text-xs font-black uppercase tracking-wider font-display">
                  <th className="px-6 py-4">Rank</th>
                  <th className="px-6 py-4">Slinger</th>
                  <th className="px-6 py-4">High Score</th>
                  <th className="px-6 py-4">Max Altitude</th>
                  <th className="px-6 py-4">Coins Collected</th>
                  <th className="px-6 py-4">Trails Beat</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/20 dark:divide-slate-800/50">
                {filteredLeaderboard.map((player) => {
                  const isCurrent = player.username === currentUsername;
                  return (
                    <tr 
                      key={player.username} 
                      className={`text-sm hover:bg-white/15 dark:hover:bg-slate-800/30 transition-colors ${
                        isCurrent ? 'bg-orange-500/10 border-l-4 border-orange-500' : ''
                      }`}
                    >
                      <td className="px-6 py-4 font-mono font-black">
                        {player.rank <= 3 ? (
                          <span className={`inline-flex items-center justify-center w-6 h-6 rounded-full text-xs font-black ${
                            player.rank === 1 ? 'bg-orange-500 text-white' :
                            player.rank === 2 ? 'bg-slate-500 text-white' :
                            'bg-amber-900 text-amber-100'
                          }`}>
                            {player.rank}
                          </span>
                        ) : (
                          <span className="text-slate-600 dark:text-slate-400 pl-2">#{player.rank}</span>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2.5">
                          <span className="text-2xl" role="img" aria-label="avatar">{player.avatar}</span>
                          <div>
                            <span className={`font-black font-display uppercase block ${isCurrent ? 'text-orange-600 dark:text-amber-400' : 'text-slate-900 dark:text-white'}`}>
                              {player.username}
                            </span>
                            {isCurrent && (
                              <span className="text-[9px] px-1.5 py-0.5 rounded bg-orange-500 text-white font-black uppercase tracking-widest font-display">
                                You
                              </span>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 font-mono font-black text-slate-800 dark:text-slate-200">
                        {player.bestScore.toLocaleString()}
                      </td>
                      <td className="px-6 py-4 font-mono font-bold text-slate-700 dark:text-slate-400">
                        {player.highestAltitude}m
                      </td>
                      <td className="px-6 py-4 font-mono text-orange-600 dark:text-yellow-400 font-black">
                        {player.coinsEarned.toLocaleString()}
                      </td>
                      <td className="px-6 py-4">
                        <span className="px-2.5 py-1 rounded bg-white/45 dark:bg-slate-950 border border-white/50 dark:border-slate-800 text-xs font-mono text-slate-800 dark:text-slate-300 font-bold">
                          {player.levelsCompleted} / 5
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {filteredLeaderboard.length === 0 && (
            <div className="p-12 text-center text-slate-600 dark:text-slate-500 text-sm font-bold font-display">
              No matching cuckoo slingers found. Try another search.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
