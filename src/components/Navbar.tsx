import React from 'react';
import { Menu, X, Coins, Trophy, Award, User, Info, MessageSquare, Play, Home, Settings, ShoppingBag } from 'lucide-react';
import { UserProfile } from '../types';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  user: UserProfile | null;
  onLogout: () => void;
}

export default function Navbar({ activeTab, setActiveTab, user, onLogout }: NavbarProps) {
  const [isOpen, setIsOpen] = React.useState(false);

  const navigation = [
    { name: 'Home', id: 'home', icon: Home },
    ...(user ? [
      { name: 'Dashboard', id: 'dashboard', icon: Play },
      { name: 'Play', id: 'play', icon: Play },
    ] : [
      { name: 'Play Quick', id: 'play', icon: Play },
    ]),
    { name: 'Leaderboard', id: 'leaderboard', icon: Trophy },
    { name: 'Achievements', id: 'achievements', icon: Award },
    { name: 'Shop', id: 'shop', icon: ShoppingBag },
    ...(user ? [{ name: 'Profile', id: 'profile', icon: User }] : []),
    { name: 'About', id: 'about', icon: Info },
    { name: 'Contact', id: 'contact', icon: MessageSquare },
    { name: 'Settings', id: 'settings', icon: Settings },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-[#87CEEB]/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-white/20 dark:border-slate-800/40 text-slate-900 dark:text-white py-2">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Brand */}
          <div className="flex items-center">
            <button 
              onClick={() => setActiveTab('home')}
              className="flex items-center space-x-3 hover:opacity-90 transition-opacity cursor-pointer"
              id="nav-logo"
            >
              <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center transform rotate-12 shadow-md">
                <span className="text-white font-black text-xl">C!</span>
              </div>
              <span className="text-xl sm:text-2xl font-black tracking-tighter text-slate-900 dark:text-white font-display uppercase">
                Angry Cuckoo
              </span>
            </button>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1.5 glass dark:glass-dark px-3 py-1.5 rounded-full border border-white/40 dark:border-slate-800/40">
            {navigation.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-link-${item.id}`}
                  onClick={() => {
                    setActiveTab(item.id);
                  }}
                  className={`flex items-center space-x-1 px-3 py-1.5 rounded-full text-xs font-black uppercase tracking-widest font-display transition-all cursor-pointer ${
                    isActive
                      ? 'bg-orange-500 text-white font-black shadow-md'
                      : 'text-slate-800 dark:text-slate-300 hover:bg-white/30 dark:hover:bg-slate-800/40'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{item.name}</span>
                </button>
              );
            })}
          </div>

          {/* User Status / Auth Buttons */}
          <div className="hidden lg:flex items-center space-x-4">
            {user ? (
              <div className="flex items-center space-x-3 glass dark:glass-dark px-3 py-1.5 rounded-full border border-white/40 dark:border-slate-800/40">
                <span className="text-xl cuckoo-char" title="Current Skin Avatar">{user.avatar}</span>
                <div className="flex flex-col text-xs font-display">
                  <span className="font-extrabold text-slate-800 dark:text-slate-200 truncate max-w-[100px]">{user.username}</span>
                  <span className="text-orange-600 dark:text-amber-400 font-black font-mono flex items-center gap-0.5">
                    Lvl {user.level}
                  </span>
                </div>
                <div className="flex items-center space-x-1 bg-white/40 dark:bg-slate-900/80 px-2.5 py-1 rounded-full text-amber-600 dark:text-yellow-400 font-mono text-sm font-bold border border-yellow-500/20">
                  <Coins className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
                  <span>{user.totalCoins}</span>
                </div>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <button
                  id="nav-login-btn"
                  onClick={() => setActiveTab('login')}
                  className="px-4 py-2 text-sm font-black uppercase tracking-wider font-display text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
                >
                  Login
                </button>
                <button
                  id="nav-register-btn"
                  onClick={() => setActiveTab('register')}
                  className="px-5 py-2.5 rounded-2xl text-xs font-black uppercase tracking-widest font-display bg-orange-500 text-white shadow-md shadow-orange-500/20 hover:bg-orange-600 transition-all cursor-pointer"
                >
                  Sign Up
                </button>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center space-x-2">
            {user && (
              <div className="flex items-center space-x-1 bg-slate-800 px-2.5 py-1 rounded-full text-yellow-400 font-mono text-xs font-bold">
                <Coins className="w-3 h-3 text-yellow-500" />
                <span>{user.totalCoins}</span>
              </div>
            )}
            <button
              id="mobile-menu-toggle"
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 focus:outline-none"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-slate-900/95 border-b border-slate-800 px-2 pt-2 pb-4 space-y-1">
          {navigation.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                id={`mobile-nav-link-${item.id}`}
                onClick={() => {
                  setActiveTab(item.id);
                  setIsOpen(false);
                }}
                className={`flex items-center space-x-2 w-full px-4 py-2.5 rounded-lg text-base font-medium transition-colors ${
                  isActive
                    ? 'bg-amber-500 text-slate-950 font-bold'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{item.name}</span>
              </button>
            );
          })}
          
          <div className="pt-4 border-t border-slate-800 px-4">
            {user ? (
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="text-2xl">{user.avatar}</span>
                  <div>
                    <p className="font-bold text-white text-sm">{user.username}</p>
                    <p className="text-xs text-slate-400">Level {user.level}</p>
                  </div>
                </div>
                <button
                  id="mobile-logout-btn"
                  onClick={() => {
                    onLogout();
                    setIsOpen(false);
                  }}
                  className="px-3 py-1.5 text-xs font-bold rounded bg-slate-800 hover:bg-red-950/40 hover:text-red-400 border border-slate-700 transition-colors"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2 py-2">
                <button
                  id="mobile-login-btn"
                  onClick={() => {
                    setActiveTab('login');
                    setIsOpen(false);
                  }}
                  className="w-full text-center px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-medium text-sm"
                >
                  Login
                </button>
                <button
                  id="mobile-register-btn"
                  onClick={() => {
                    setActiveTab('register');
                    setIsOpen(false);
                  }}
                  className="w-full text-center px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-sm"
                >
                  Sign Up
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
