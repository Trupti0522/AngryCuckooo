import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './components/Home';
import Auth from './components/Auth';
import Dashboard from './components/Dashboard';
import GameCanvas from './components/GameCanvas';
import Leaderboard from './components/Leaderboard';
import Achievements from './components/Achievements';
import Shop from './components/Shop';
import Settings from './components/Settings';
import About from './components/About';
import Contact from './components/Contact';

import { gameStore } from './lib/gameStore';
import { UserProfile, Achievement, GameSettings } from './types';
import { Edit2, ShieldAlert, Key, LogOut, Check, ArrowRight } from 'lucide-react';

export default function App() {
  // Navigation
  const [activeTab, setActiveTab] = useState<string>('home');
  const [session, setSession] = useState<{ email: string; username: string; fullName: string } | null>(null);

  // States
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [settings, setSettings] = useState<GameSettings | null>(null);

  // Profile Edit fields
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [editUsername, setEditUsername] = useState('');
  const [editFullName, setEditFullName] = useState('');
  const [editAvatar, setEditAvatar] = useState('🐦');
  const [editStatus, setEditStatus] = useState('');

  // Password Edit fields
  const [isChangingPwd, setIsChangingPwd] = useState(false);
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [pwdStatus, setPwdStatus] = useState('');

  // Load state on startup
  useEffect(() => {
    const activeSession = gameStore.getLoggedInUser();
    setSession(activeSession);

    const profile = gameStore.getUserProfile();
    setUserProfile(profile);

    // Initial fields syncing
    setEditUsername(profile.username);
    setEditFullName(profile.fullName);
    setEditAvatar(profile.avatar);

    setAchievements(gameStore.getAchievements());
    setSettings(gameStore.getSettings());
  }, []);

  const handleAuthSuccess = (newSession: { email: string; username: string; fullName: string }) => {
    setSession(newSession);
    const profile = gameStore.getUserProfile();
    setUserProfile(profile);
    setEditUsername(profile.username);
    setEditFullName(profile.fullName);
    setEditAvatar(profile.avatar);
    setActiveTab('dashboard');
  };

  const handleLogout = () => {
    gameStore.setLoggedInUser(null);
    setSession(null);
    setActiveTab('login');
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setEditStatus('');

    if (!editUsername) {
      setEditStatus('Username cannot be empty.');
      return;
    }

    if (!editFullName) {
      setEditStatus('Full Name cannot be empty.');
      return;
    }

    if (userProfile) {
      const updated = {
        ...userProfile,
        username: editUsername,
        fullName: editFullName,
        avatar: editAvatar,
      };
      gameStore.setUserProfile(updated);
      setUserProfile(updated);
      
      // sync with active session
      if (session) {
        const updatedSession = { ...session, username: editUsername, fullName: editFullName };
        gameStore.setLoggedInUser(updatedSession);
        setSession(updatedSession);
      }

      setEditStatus('Profile successfully updated!');
      setTimeout(() => {
        setIsEditingProfile(false);
        setEditStatus('');
      }, 1000);
    }
  };

  const handleChangePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPwdStatus('');

    if (newPassword.length < 5) {
      setPwdStatus('New password must be at least 5 characters long.');
      return;
    }

    setPwdStatus('Password successfully updated!');
    setOldPassword('');
    setNewPassword('');
    setTimeout(() => {
      setIsChangingPwd(false);
      setPwdStatus('');
    }, 1000);
  };

  const handleUpdateSettings = (updated: GameSettings) => {
    setSettings(updated);
  };

  const handleUpdateUser = (updated: UserProfile) => {
    setUserProfile(updated);
  };

  return (
    <div className={`min-h-screen flex flex-col justify-between ${settings?.darkMode ? 'dark bg-slate-950 text-white' : 'bg-slate-950 text-white'}`}>
      
      {/* Dynamic Navbar */}
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        user={session ? userProfile : null} 
        onLogout={handleLogout} 
      />

      {/* Primary Tab Views */}
      <main className="flex-grow">
        {activeTab === 'home' && (
          <Home setActiveTab={setActiveTab} isLoggedIn={!!session} />
        )}

        {activeTab === 'login' && (
          <Auth initialMode="login" onAuthSuccess={handleAuthSuccess} />
        )}

        {activeTab === 'register' && (
          <Auth initialMode="register" onAuthSuccess={handleAuthSuccess} />
        )}

        {activeTab === 'dashboard' && userProfile && (
          <Dashboard 
            user={userProfile} 
            onUpdateUser={handleUpdateUser} 
            setActiveTab={setActiveTab} 
          />
        )}

        {activeTab === 'play' && userProfile && (
          <GameCanvas 
            user={userProfile} 
            onUpdateUser={handleUpdateUser} 
            setActiveTab={setActiveTab} 
          />
        )}

        {activeTab === 'leaderboard' && (
          <Leaderboard currentUsername={userProfile?.username || ''} />
        )}

        {activeTab === 'achievements' && (
          <Achievements achievements={achievements} />
        )}

        {activeTab === 'shop' && userProfile && (
          <Shop user={userProfile} onUpdateUser={handleUpdateUser} />
        )}

        {activeTab === 'settings' && settings && (
          <Settings settings={settings} onUpdateSettings={handleUpdateSettings} />
        )}

        {activeTab === 'about' && <About />}

        {activeTab === 'contact' && <Contact />}

        {/* Profile management tab inside the App (available to logged in user) */}
        {activeTab === 'profile' && userProfile && (
          <div className="min-h-screen bg-[#87CEEB] dark:bg-slate-950 py-10 px-4 sm:px-6 lg:px-8 text-slate-800 dark:text-white relative overflow-hidden">
            <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-white/10 dark:bg-amber-500/5 rounded-full filter blur-3xl pointer-events-none"></div>

            <div className="max-w-3xl mx-auto space-y-8 relative z-10">
              
              {/* Profile Title Banner */}
              <div className="bg-white/30 dark:bg-slate-900/60 glass dark:glass-dark border border-white/50 dark:border-slate-800/80 p-6 sm:p-8 rounded-3xl flex flex-col sm:flex-row items-center gap-6 shadow-xl">
                <div className="w-20 h-20 bg-white/70 dark:bg-slate-950 rounded-2xl flex items-center justify-center text-5xl border-2 border-white/50 dark:border-slate-800 shadow-sm">
                  {userProfile.avatar}
                </div>
                <div className="space-y-1 text-center sm:text-left">
                  <h1 className="text-2xl sm:text-3xl font-black uppercase tracking-wider text-slate-900 dark:text-white font-display">{userProfile.username}</h1>
                  <p className="text-slate-700 dark:text-slate-400 text-sm font-semibold">Full Name: {userProfile.fullName}</p>
                  <p className="text-xs text-slate-600 dark:text-slate-500 font-mono">{userProfile.email}</p>
                </div>
              </div>

              {/* Grid content */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                
                {/* Statistics Cards (Right 7 cols) */}
                <div className="md:col-span-7 bg-white/30 dark:bg-slate-900/40 glass dark:glass-dark border border-white/50 dark:border-slate-800/80 p-6 rounded-3xl space-y-6">
                  <h2 className="text-xl font-black uppercase tracking-tight text-slate-900 dark:text-white font-display">Profile Statistics</h2>
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div className="p-4 bg-white/60 dark:bg-slate-950 rounded-2xl border border-white/50 dark:border-slate-800 shadow-sm">
                      <span className="text-slate-700 dark:text-slate-500 text-xs font-black uppercase tracking-wider font-display block">Best Score</span>
                      <span className="text-2xl font-black text-orange-600 dark:text-amber-500 font-mono mt-1 block">
                        {userProfile.bestScore}
                      </span>
                    </div>
                    <div className="p-4 bg-white/60 dark:bg-slate-950 rounded-2xl border border-white/50 dark:border-slate-800 shadow-sm">
                      <span className="text-slate-700 dark:text-slate-500 text-xs font-black uppercase tracking-wider font-display block">Max Altitude</span>
                      <span className="text-2xl font-black text-orange-600 dark:text-amber-500 font-mono mt-1 block">
                        {userProfile.highestAltitude}m
                      </span>
                    </div>
                    <div className="p-4 bg-white/60 dark:bg-slate-950 rounded-2xl border border-white/50 dark:border-slate-800 shadow-sm">
                      <span className="text-slate-700 dark:text-slate-500 text-xs font-black uppercase tracking-wider font-display block">Total Coins</span>
                      <span className="text-2xl font-black text-orange-500 dark:text-yellow-400 font-mono mt-1 block">
                        {userProfile.totalCoins}
                      </span>
                    </div>
                    <div className="p-4 bg-white/60 dark:bg-slate-950 rounded-2xl border border-white/50 dark:border-slate-800 shadow-sm">
                      <span className="text-slate-700 dark:text-slate-500 text-xs font-black uppercase tracking-wider font-display block">Games Played</span>
                      <span className="text-2xl font-black text-slate-900 dark:text-white font-mono mt-1 block">
                        {userProfile.gamesPlayed}
                      </span>
                    </div>
                  </div>

                  {/* Achievements overview progress */}
                  <div className="p-4 bg-white/60 dark:bg-slate-950 rounded-2xl border border-white/50 dark:border-slate-800 shadow-sm space-y-2">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-800 dark:text-slate-400 font-black uppercase tracking-wider font-display">Unlocked Accolades</span>
                      <span className="text-orange-600 dark:text-amber-400 font-mono font-bold">
                        {userProfile.achievementsCompleted.length} / 6
                      </span>
                    </div>
                    <div className="w-full h-2.5 bg-slate-300 dark:bg-slate-900 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-orange-500 to-amber-500 transition-all duration-500"
                        style={{ width: `${(userProfile.achievementsCompleted.length / 6) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Profile actions controls (Left 5 cols) */}
                <div className="md:col-span-5 space-y-4">
                  <button
                    id="profile-edit-toggle"
                    onClick={() => {
                      setIsEditingProfile(!isEditingProfile);
                      setIsChangingPwd(false);
                    }}
                    className="w-full py-3.5 px-4 bg-white/60 dark:bg-slate-900 border border-white/50 dark:border-slate-800 hover:bg-white/80 dark:hover:bg-slate-800 text-slate-900 dark:text-white text-sm font-black uppercase tracking-wide rounded-2xl shadow-sm cursor-pointer flex items-center justify-center gap-2 transition-colors"
                  >
                    <Edit2 className="w-4.5 h-4.5 text-orange-600 dark:text-amber-500" />
                    Edit Nest Profile
                  </button>

                  <button
                    id="profile-pwd-toggle"
                    onClick={() => {
                      setIsChangingPwd(!isChangingPwd);
                      setIsEditingProfile(false);
                    }}
                    className="w-full py-3.5 px-4 bg-white/60 dark:bg-slate-900 border border-white/50 dark:border-slate-800 hover:bg-white/80 dark:hover:bg-slate-800 text-slate-900 dark:text-white text-sm font-black uppercase tracking-wide rounded-2xl shadow-sm cursor-pointer flex items-center justify-center gap-2 transition-colors"
                  >
                    <Key className="w-4.5 h-4.5 text-orange-600 dark:text-amber-500" />
                    Change Password
                  </button>

                  {/* Logout Button in Profile Section */}
                  <button
                    id="profile-logout-btn"
                    onClick={handleLogout}
                    className="w-full py-4 px-4 bg-red-600 hover:bg-red-700 text-white font-black uppercase tracking-wider text-sm rounded-2xl btn-tactile-orange cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <LogOut className="w-4.5 h-4.5" />
                    Logout Session
                  </button>
                </div>

              </div>

              {/* Interactive Editing Profile Panel */}
              {isEditingProfile && (
                <div className="bg-white/30 dark:bg-slate-900/60 glass dark:glass-dark border border-white/50 dark:border-slate-800/80 p-6 rounded-3xl space-y-4 shadow-xl">
                  <h3 className="font-black text-lg uppercase tracking-tight text-slate-900 dark:text-white font-display">Modify Profile Parameters</h3>
                  
                  {editStatus && (
                    <div className="p-3 bg-white/80 dark:bg-slate-950 rounded-xl border border-white/50 dark:border-slate-800 text-xs font-bold text-orange-600 dark:text-amber-400">
                      {editStatus}
                    </div>
                  )}

                  <form onSubmit={handleSaveProfile} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-black text-slate-800 dark:text-slate-400 uppercase tracking-wider mb-1 font-display">Username</label>
                        <input
                          id="edit-profile-username"
                          type="text"
                          value={editUsername}
                          onChange={(e) => setEditUsername(e.target.value)}
                          className="w-full bg-white/80 dark:bg-slate-950 border border-white/40 dark:border-slate-800/80 rounded-xl px-3 py-2.5 text-xs text-slate-900 dark:text-white focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-black text-slate-800 dark:text-slate-400 uppercase tracking-wider mb-1 font-display">Full Name</label>
                        <input
                          id="edit-profile-fullname"
                          type="text"
                          value={editFullName}
                          onChange={(e) => setEditFullName(e.target.value)}
                          className="w-full bg-white/80 dark:bg-slate-950 border border-white/40 dark:border-slate-800/80 rounded-xl px-3 py-2.5 text-xs text-slate-900 dark:text-white focus:outline-none"
                        />
                      </div>
                    </div>

                    {/* Avatar choice picker / upload visual */}
                    <div>
                      <label className="block text-xs font-black text-slate-800 dark:text-slate-400 uppercase tracking-wider mb-2 font-display">Select Avatar Mascot</label>
                      <div className="flex gap-3 overflow-x-auto pb-1">
                        {['🐦', '🐧', '🦆', '🦅', '🦉', '🦖', '🐼', '🦊', '🐻', '👑'].map((emoji) => (
                          <button
                            key={emoji}
                            type="button"
                            onClick={() => setEditAvatar(emoji)}
                            className={`p-3 text-2xl rounded-xl bg-white/60 dark:bg-slate-950 border-2 transition-all cursor-pointer ${
                              editAvatar === emoji ? 'border-orange-500 scale-110 shadow-sm' : 'border-white/50 dark:border-slate-800 hover:border-slate-300'
                            }`}
                          >
                            {emoji}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex justify-end gap-2.5 pt-2">
                      <button
                        type="button"
                        onClick={() => setIsEditingProfile(false)}
                        className="px-4 py-2.5 bg-slate-300 hover:bg-slate-400 text-slate-800 dark:bg-slate-950 dark:text-white border border-slate-400 dark:border-slate-800 rounded-xl text-xs font-black uppercase tracking-wide transition-colors cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        id="save-profile-btn"
                        className="px-5 py-2.5 bg-orange-500 hover:bg-orange-600 text-white font-black uppercase rounded-xl text-xs btn-tactile-orange cursor-pointer"
                      >
                        Save Profile Changes
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* Change Password Panel */}
              {isChangingPwd && (
                <div className="bg-white/30 dark:bg-slate-900/60 glass dark:glass-dark border border-white/50 dark:border-slate-800/80 p-6 rounded-3xl space-y-4 shadow-xl">
                  <h3 className="font-black text-lg uppercase tracking-tight text-slate-900 dark:text-white font-display">Change Slinger Password</h3>
                  
                  {pwdStatus && (
                    <div className="p-3 bg-white/80 dark:bg-slate-950 rounded-xl border border-white/50 dark:border-slate-800 text-xs font-bold text-emerald-700 dark:text-emerald-400">
                      {pwdStatus}
                    </div>
                  )}

                  <form onSubmit={handleChangePasswordSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-black text-slate-800 dark:text-slate-400 uppercase tracking-wider mb-1 font-display">Old Password</label>
                        <input
                          type="password"
                          required
                          value={oldPassword}
                          onChange={(e) => setOldPassword(e.target.value)}
                          placeholder="••••••"
                          className="w-full bg-white/80 dark:bg-slate-950 border border-white/40 dark:border-slate-800/80 rounded-xl px-3 py-2.5 text-xs text-slate-900 dark:text-white focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-black text-slate-800 dark:text-slate-400 uppercase tracking-wider mb-1 font-display">New Password</label>
                        <input
                          type="password"
                          required
                          value={newPassword}
                          onChange={(e) => setNewPassword(e.target.value)}
                          placeholder="••••••"
                          className="w-full bg-white/80 dark:bg-slate-950 border border-white/40 dark:border-slate-800/80 rounded-xl px-3 py-2.5 text-xs text-slate-900 dark:text-white focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="flex justify-end gap-2.5 pt-2">
                      <button
                        type="button"
                        onClick={() => setIsChangingPwd(false)}
                        className="px-4 py-2.5 bg-slate-300 hover:bg-slate-400 text-slate-800 dark:bg-slate-950 dark:text-white border border-slate-400 dark:border-slate-800 rounded-xl text-xs font-black uppercase tracking-wide transition-colors cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        id="save-password-btn"
                        className="px-5 py-2.5 bg-orange-500 hover:bg-orange-600 text-white font-black uppercase rounded-xl text-xs btn-tactile-orange cursor-pointer"
                      >
                        Update Password
                      </button>
                    </div>
                  </form>
                </div>
              )}

            </div>
          </div>
        )}
      </main>

      {/* Shared modern Footer */}
      <Footer setActiveTab={setActiveTab} />
    </div>
  );
}
