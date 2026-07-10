import React from 'react';
import { Eye, EyeOff, Mail, Lock, User, CheckCircle, AlertTriangle } from 'lucide-react';
import { gameStore } from '../lib/gameStore';

interface AuthProps {
  initialMode: 'login' | 'register';
  onAuthSuccess: (session: { email: string; username: string; fullName: string }) => void;
}

export default function Auth({ initialMode, onAuthSuccess }: AuthProps) {
  const [mode, setMode] = React.useState<'login' | 'register'>(initialMode);
  
  // Fields
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [username, setUsername] = React.useState('');
  const [fullName, setFullName] = React.useState('');
  const [confirmPassword, setConfirmPassword] = React.useState('');

  // UI state
  const [showPassword, setShowPassword] = React.useState(false);
  const [rememberMe, setRememberMe] = React.useState(true);
  const [errorMsg, setErrorMsg] = React.useState('');
  const [successMsg, setSuccessMsg] = React.useState('');

  React.useEffect(() => {
    setMode(initialMode);
    setErrorMsg('');
    setSuccessMsg('');
  }, [initialMode]);

  const validateEmail = (emailStr: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailStr);
  };

  const validatePasswordStrength = (pwd: string) => {
    // at least 6 characters, contains a digit or special character
    return pwd.length >= 6 && /[\d\W]/.test(pwd);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!email) {
      setErrorMsg('Email field is required.');
      return;
    }

    if (!validateEmail(email)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    if (!password) {
      setErrorMsg('Password field is required.');
      return;
    }

    if (mode === 'register') {
      if (!username) {
        setErrorMsg('Username is required.');
        return;
      }
      if (!fullName) {
        setErrorMsg('Full Name is required.');
        return;
      }
      if (!validatePasswordStrength(password)) {
        setErrorMsg('Password must be at least 6 characters long and contain at least one number or special symbol.');
        return;
      }
      if (password !== confirmPassword) {
        setErrorMsg('Passwords do not match.');
        return;
      }

      // Successful registration
      setSuccessMsg('Registration successful! Launching your dashboard...');
      setTimeout(() => {
        const session = { email, username, fullName };
        gameStore.setLoggedInUser(session);
        onAuthSuccess(session);
      }, 1200);

    } else {
      // Login simulation
      if (password.length < 4) {
        setErrorMsg('Invalid password. Minimum length is 4 characters.');
        return;
      }

      setSuccessMsg('Welcome back to Angry Cuckoo! Launching...');
      setTimeout(() => {
        // Find existing or mock user info
        const existingProfile = gameStore.getUserProfile();
        const session = { 
          email, 
          username: existingProfile.username || 'AngrySlinger', 
          fullName: existingProfile.fullName || 'Brave Slinger' 
        };
        gameStore.setLoggedInUser(session);
        onAuthSuccess(session);
      }, 1200);
    }
  };

  const handleForgotPassword = () => {
    if (!email || !validateEmail(email)) {
      setErrorMsg('Please enter a valid email to receive a recovery code.');
      return;
    }
    setSuccessMsg(`A recovery link has been dispatched to ${email}!`);
  };

  return (
    <div className="min-h-screen bg-[#87CEEB] dark:bg-slate-950 flex flex-col justify-center items-center py-12 px-4 sm:px-6 lg:px-8 text-slate-800 dark:text-white relative overflow-hidden">
      
      {/* Absolute design backdrops */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-white/10 dark:bg-red-600/10 rounded-full filter blur-3xl"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-white/10 dark:bg-amber-500/10 rounded-full filter blur-3xl"></div>

      <div className="max-w-md w-full space-y-8 bg-white/30 dark:bg-slate-900/60 glass dark:glass-dark p-8 rounded-3xl border border-white/50 dark:border-slate-800/80 shadow-2xl relative z-10">
        
        {/* Title / Switcher */}
        <div className="text-center">
          <span className="text-5xl" role="img" aria-label="logo">🤪</span>
          <h2 className="mt-4 text-3xl font-black text-slate-900 dark:text-white uppercase tracking-wider font-display">
            {mode === 'login' ? 'Welcome Slinger' : 'Join the Nest'}
          </h2>
          <p className="mt-2 text-sm text-slate-700 dark:text-slate-400 font-semibold">
            {mode === 'login' 
              ? 'Enter your details to reclaim your cuckoo high scores!' 
              : 'Sign up to build records, unlock hats, and save eggs!'}
          </p>
        </div>

        {/* Notifications */}
        {errorMsg && (
          <div className="bg-red-500/10 border border-red-500/30 p-3 rounded-xl flex items-start gap-2.5 text-red-800 dark:text-red-300 text-sm font-bold animate-shake">
            <AlertTriangle className="w-5 h-5 text-red-600 dark:text-red-500 shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}

        {successMsg && (
          <div className="bg-emerald-500/10 border border-emerald-500/30 p-3 rounded-xl flex items-start gap-2.5 text-emerald-800 dark:text-emerald-300 text-sm font-bold">
            <CheckCircle className="w-5 h-5 text-emerald-600 dark:text-emerald-500 shrink-0 mt-0.5" />
            <span>{successMsg}</span>
          </div>
        )}

        <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
          
          {/* Email */}
          <div>
            <label className="block text-xs font-black text-slate-800 dark:text-slate-400 uppercase tracking-wider mb-1.5 font-display">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-3.5 w-5 h-5 text-slate-600 dark:text-slate-400" />
              <input
                id="auth-email-input"
                type="text"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="slinger@example.com"
                className="w-full bg-white/80 dark:bg-slate-950 border border-white/50 dark:border-slate-800/80 focus:border-orange-500 focus:outline-none rounded-xl pl-10 pr-4 py-3 text-sm text-slate-900 dark:text-white transition-all shadow-sm"
              />
            </div>
          </div>

          {/* Registration Extra Fields */}
          {mode === 'register' && (
            <>
              {/* Username */}
              <div>
                <label className="block text-xs font-black text-slate-800 dark:text-slate-400 uppercase tracking-wider mb-1.5 font-display">
                  Choose Username
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-3.5 w-5 h-5 text-slate-600 dark:text-slate-400" />
                  <input
                    id="auth-username-input"
                    type="text"
                    required
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="EpicSlinger99"
                    className="w-full bg-white/80 dark:bg-slate-950 border border-white/50 dark:border-slate-800/80 focus:border-orange-500 focus:outline-none rounded-xl pl-10 pr-4 py-3 text-sm text-slate-900 dark:text-white transition-all shadow-sm"
                  />
                </div>
              </div>

              {/* Full Name */}
              <div>
                <label className="block text-xs font-black text-slate-800 dark:text-slate-400 uppercase tracking-wider mb-1.5 font-display">
                  Full Name
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-3.5 w-5 h-5 text-slate-600 dark:text-slate-400" />
                  <input
                    id="auth-fullname-input"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Jack Wood"
                    className="w-full bg-white/80 dark:bg-slate-950 border border-white/50 dark:border-slate-800/80 focus:border-orange-500 focus:outline-none rounded-xl pl-10 pr-4 py-3 text-sm text-slate-900 dark:text-white transition-all shadow-sm"
                  />
                </div>
              </div>
            </>
          )}

          {/* Password */}
          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="block text-xs font-black text-slate-800 dark:text-slate-400 uppercase tracking-wider font-display">
                Password
              </label>
              {mode === 'login' && (
                <button
                  type="button"
                  onClick={handleForgotPassword}
                  className="text-xs text-orange-600 dark:text-amber-500 font-bold hover:underline cursor-pointer"
                >
                  Forgot Password?
                </button>
              )}
            </div>
            <div className="relative">
              <Lock className="absolute left-3 top-3.5 w-5 h-5 text-slate-600 dark:text-slate-400" />
              <input
                id="auth-password-input"
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-white/80 dark:bg-slate-950 border border-white/50 dark:border-slate-800/80 focus:border-orange-500 focus:outline-none rounded-xl pl-10 pr-12 py-3 text-sm text-slate-900 dark:text-white transition-all shadow-sm"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3.5 text-slate-500 hover:text-white cursor-pointer"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Confirm Password (register) */}
          {mode === 'register' && (
            <div>
              <label className="block text-xs font-black text-slate-800 dark:text-slate-400 uppercase tracking-wider mb-1.5 font-display">
                Confirm Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-3.5 w-5 h-5 text-slate-600 dark:text-slate-400" />
                <input
                  id="auth-confirmpassword-input"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-white/80 dark:bg-slate-950 border border-white/50 dark:border-slate-800/80 focus:border-orange-500 focus:outline-none rounded-xl pl-10 pr-4 py-3 text-sm text-slate-900 dark:text-white transition-all shadow-sm"
                />
              </div>
            </div>
          )}

          {/* Remember Me Toggle */}
          {mode === 'login' && (
            <div className="flex items-center">
              <input
                id="remember-me"
                name="remember-me"
                type="checkbox"
                checked={rememberMe}
                onChange={() => setRememberMe(!rememberMe)}
                className="h-4 w-4 text-orange-600 focus:ring-orange-500 border-white/50 dark:border-slate-800 bg-white dark:bg-slate-950 rounded"
              />
              <label htmlFor="remember-me" className="ml-2 block text-xs text-slate-700 dark:text-slate-400 font-semibold cursor-pointer">
                Remember my cuckoo session
              </label>
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            id="auth-submit-btn"
            className="w-full mt-4 py-3.5 px-4 rounded-xl font-black uppercase tracking-wider text-white btn-tactile-orange cursor-pointer transition-all"
          >
            {mode === 'login' ? 'Launch Slingshot' : 'Create Nest profile'}
          </button>
        </form>

        {/* Swap Switcher */}
        <div className="text-center pt-4 border-t border-white/50 dark:border-slate-800/80 text-sm text-slate-700 dark:text-slate-400">
          {mode === 'login' ? (
            <span>
              New to the forest?{' '}
              <button
                onClick={() => setMode('register')}
                className="text-orange-600 dark:text-orange-400 font-bold hover:underline cursor-pointer"
              >
                Register a new profile
              </button>
            </span>
          ) : (
            <span>
              Already registered?{' '}
              <button
                onClick={() => setMode('login')}
                className="text-orange-600 dark:text-orange-400 font-bold hover:underline cursor-pointer"
              >
                Sign in here
              </button>
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
