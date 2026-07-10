import React from 'react';
import { Settings as SettingsIcon, Volume2, Globe, Bell, Sun, Moon, RotateCcw, Save } from 'lucide-react';
import { GameSettings } from '../types';
import { gameStore } from '../lib/gameStore';

interface SettingsProps {
  settings: GameSettings;
  onUpdateSettings: (settings: GameSettings) => void;
}

export default function Settings({ settings, onUpdateSettings }: SettingsProps) {
  const [successMsg, setSuccessMsg] = React.useState('');

  const handleToggleDarkMode = () => {
    const updated = { ...settings, darkMode: !settings.darkMode };
    onUpdateSettings(updated);
    gameStore.setSettings(updated);
  };

  const handleVolumeChange = (field: 'musicVolume' | 'soundVolume', value: number) => {
    const updated = { ...settings, [field]: value };
    onUpdateSettings(updated);
    gameStore.setSettings(updated);
  };

  const handleLanguageChange = (lang: string) => {
    const updated = { ...settings, language: lang };
    onUpdateSettings(updated);
    gameStore.setSettings(updated);
  };

  const handleToggleNotifications = () => {
    const updated = { ...settings, notificationsEnabled: !settings.notificationsEnabled };
    onUpdateSettings(updated);
    gameStore.setSettings(updated);
  };

  const handleRestoreDefaults = () => {
    const defaults = {
      darkMode: false,
      musicVolume: 50,
      soundVolume: 75,
      language: "English",
      notificationsEnabled: true
    };
    onUpdateSettings(defaults);
    gameStore.setSettings(defaults);
    setSuccessMsg('Restored default configuration settings!');
    setTimeout(() => setSuccessMsg(''), 1500);
  };

  const handleSave = () => {
    setSuccessMsg('Your adjustments have been synchronized safely!');
    setTimeout(() => setSuccessMsg(''), 1500);
  };

  return (
    <div className="min-h-screen bg-[#87CEEB] dark:bg-slate-950 text-slate-800 dark:text-slate-200 font-sans py-10 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      
      {/* Visual background element */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-orange-500/10 dark:bg-amber-500/5 rounded-full filter blur-3xl pointer-events-none"></div>

      <div className="max-w-2xl mx-auto space-y-8 relative z-10">
        
        {/* Title */}
        <div className="text-center space-y-2">
          <SettingsIcon className="w-12 h-12 text-orange-600 dark:text-amber-400 mx-auto animate-spin-slow" />
          <h1 className="text-3xl sm:text-5xl font-black font-display text-slate-900 dark:text-white uppercase tracking-wider">
            Game Configurations
          </h1>
          <p className="text-slate-700 dark:text-slate-400 text-sm font-display font-bold">
            Adjust sound levels, visual display preferences, notifications, and language selections.
          </p>
        </div>

        {/* Success Alert */}
        {successMsg && (
          <div className="p-4 bg-emerald-950/20 border border-emerald-500/40 text-emerald-800 dark:text-emerald-300 text-sm rounded-2xl text-center font-bold font-display">
            {successMsg}
          </div>
        )}

        {/* Configurations card */}
        <div className="bg-white/30 dark:bg-slate-900/60 glass dark:glass-dark border border-white/50 dark:border-slate-800 p-6 sm:p-8 rounded-3xl space-y-6 shadow-xl">
          
          {/* Theme Toggle option */}
          <div className="flex items-center justify-between p-4 bg-white/40 dark:bg-slate-950 rounded-2xl border border-white/50 dark:border-slate-800/60 shadow-inner">
            <div className="space-y-1">
              <h3 className="font-black font-display uppercase text-sm text-slate-900 dark:text-white">Color Theme</h3>
              <p className="text-xs text-slate-600 dark:text-slate-500 font-medium">Choose between dark slate or high-contrast styles.</p>
            </div>
            <button
              id="settings-theme-toggle"
              onClick={handleToggleDarkMode}
              className="p-3 rounded-xl bg-white/60 dark:bg-slate-800 hover:bg-white/80 dark:hover:bg-slate-700 text-orange-600 dark:text-amber-400 border border-white/60 dark:border-slate-700 transition-colors cursor-pointer"
            >
              {settings.darkMode ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5 text-orange-500" />}
            </button>
          </div>

          {/* Volume Settings */}
          <div className="space-y-4">
            <h3 className="font-black font-display uppercase text-xs text-slate-700 dark:text-slate-400 tracking-wider">Audio Sliders</h3>
            
            <div className="space-y-2 p-4 bg-white/40 dark:bg-slate-950 rounded-2xl border border-white/50 dark:border-slate-800/60 shadow-inner">
              <div className="flex justify-between text-xs font-black font-display uppercase text-slate-900 dark:text-white">
                <span className="flex items-center gap-1.5"><Volume2 className="w-4 h-4 text-orange-600 dark:text-amber-500" /> Music Volume</span>
                <span className="font-mono">{settings.musicVolume}%</span>
              </div>
              <input
                id="music-volume-slider"
                type="range"
                min="0"
                max="100"
                value={settings.musicVolume}
                onChange={(e) => handleVolumeChange('musicVolume', parseInt(e.target.value))}
                className="w-full accent-orange-500 cursor-pointer h-2 bg-slate-300 dark:bg-slate-800 rounded-lg appearance-none"
              />
            </div>

            <div className="space-y-2 p-4 bg-white/40 dark:bg-slate-950 rounded-2xl border border-white/50 dark:border-slate-800/60 shadow-inner">
              <div className="flex justify-between text-xs font-black font-display uppercase text-slate-900 dark:text-white">
                <span className="flex items-center gap-1.5"><Volume2 className="w-4 h-4 text-orange-600 dark:text-amber-500" /> Sound Effects</span>
                <span className="font-mono">{settings.soundVolume}%</span>
              </div>
              <input
                id="sound-volume-slider"
                type="range"
                min="0"
                max="100"
                value={settings.soundVolume}
                onChange={(e) => handleVolumeChange('soundVolume', parseInt(e.target.value))}
                className="w-full accent-orange-500 cursor-pointer h-2 bg-slate-300 dark:bg-slate-800 rounded-lg appearance-none"
              />
            </div>
          </div>

          {/* Language Selector */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-white/40 dark:bg-slate-950 rounded-2xl border border-white/50 dark:border-slate-800/60 gap-4 shadow-inner">
            <div className="space-y-1">
              <h3 className="font-black font-display uppercase text-sm flex items-center gap-1.5 text-slate-900 dark:text-white"><Globe className="w-4 h-4 text-orange-600 dark:text-amber-500" /> Language</h3>
              <p className="text-xs text-slate-600 dark:text-slate-500 font-medium">Select language for instructions and alerts.</p>
            </div>
            <select
              id="language-select"
              value={settings.language}
              onChange={(e) => handleLanguageChange(e.target.value)}
              className="bg-white/60 dark:bg-slate-800 border border-white/60 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-orange-500 cursor-pointer font-bold font-display"
            >
              <option value="English" className="text-slate-900">English</option>
              <option value="Español" className="text-slate-900">Español (Spanish)</option>
              <option value="Français" className="text-slate-900">Français (French)</option>
              <option value="Deutsch" className="text-slate-900">Deutsch (German)</option>
            </select>
          </div>

          {/* Notifications Toggle */}
          <div className="flex items-center justify-between p-4 bg-white/40 dark:bg-slate-950 rounded-2xl border border-white/50 dark:border-slate-800/60 shadow-inner">
            <div className="space-y-1">
              <h3 className="font-black font-display uppercase text-sm flex items-center gap-1.5 text-slate-900 dark:text-white"><Bell className="w-4 h-4 text-orange-600 dark:text-amber-500" /> Push Notifications</h3>
              <p className="text-xs text-slate-600 dark:text-slate-500 font-medium">Receive alerts when new daily rewards are ready.</p>
            </div>
            <button
              id="notifications-toggle-btn"
              onClick={handleToggleNotifications}
              className={`px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider border cursor-pointer transition-all font-display ${
                settings.notificationsEnabled 
                  ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-700 dark:text-emerald-400' 
                  : 'bg-white/50 dark:bg-slate-800 border-white/60 dark:border-slate-700 text-slate-500 dark:text-slate-400'
              }`}
            >
              {settings.notificationsEnabled ? 'Enabled' : 'Disabled'}
            </button>
          </div>

          {/* Button actions footer */}
          <div className="pt-6 border-t border-white/40 dark:border-slate-800/80 flex flex-col sm:flex-row justify-end gap-4">
            <button
              id="settings-reset-btn"
              onClick={handleRestoreDefaults}
              className="px-6 py-3.5 rounded-2xl text-xs font-black uppercase tracking-wider bg-[#334155] hover:bg-[#475569] text-white border-2 border-[#1e293b] btn-tactile-slate transition-all cursor-pointer flex items-center justify-center gap-1.5"
            >
              <RotateCcw className="w-4.5 h-4.5" /> Restore Defaults
            </button>
            <button
              id="settings-save-btn"
              onClick={handleSave}
              className="px-6 py-3.5 rounded-2xl text-xs font-black uppercase tracking-wider btn-tactile-orange text-white shadow-lg cursor-pointer flex items-center justify-center gap-1.5"
            >
              <Save className="w-4.5 h-4.5" /> Save Preferences
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
