import { Award, Gamepad2, Heart, Shield, HelpCircle } from 'lucide-react';

interface FooterProps {
  setActiveTab: (tab: string) => void;
}

export default function Footer({ setActiveTab }: FooterProps) {
  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-900 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand/About */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <span className="text-2xl">🤪</span>
              <span className="font-extrabold uppercase bg-gradient-to-r from-red-500 to-amber-400 bg-clip-text text-transparent text-xl tracking-wider">
                Angry Cuckoo
              </span>
            </div>
            <p className="text-sm text-slate-500 leading-relaxed">
              Launch crazy cuckoo birds from your high-tension catapult! Crush structures, unlock wild achievements, and protect the sacred golden nests from pesky egg-stealing squirrels.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold mb-4 text-sm uppercase tracking-wider">Navigate</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <button onClick={() => setActiveTab('home')} className="hover:text-amber-400 transition-colors cursor-pointer">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('play')} className="hover:text-amber-400 transition-colors cursor-pointer">
                  Play Game
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('leaderboard')} className="hover:text-amber-400 transition-colors cursor-pointer">
                  Leaderboard
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('shop')} className="hover:text-amber-400 transition-colors cursor-pointer">
                  Outfits Shop
                </button>
              </li>
            </ul>
          </div>

          {/* Help & Support */}
          <div>
            <h3 className="text-white font-bold mb-4 text-sm uppercase tracking-wider">Help & Community</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <button onClick={() => setActiveTab('about')} className="hover:text-amber-400 transition-colors cursor-pointer">
                  About Story
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('contact')} className="hover:text-amber-400 transition-colors cursor-pointer">
                  Contact Support
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('settings')} className="hover:text-amber-400 transition-colors cursor-pointer">
                  Game Settings
                </button>
              </li>
            </ul>
          </div>

          {/* Legal / Social */}
          <div>
            <h3 className="text-white font-bold mb-4 text-sm uppercase tracking-wider">Legal</h3>
            <ul className="space-y-2 text-sm text-slate-500">
              <li className="flex items-center space-x-2">
                <Shield className="w-3.5 h-3.5" />
                <span className="hover:text-slate-300 cursor-pointer">Privacy Policy</span>
              </li>
              <li className="flex items-center space-x-2">
                <Gamepad2 className="w-3.5 h-3.5" />
                <span className="hover:text-slate-300 cursor-pointer">Terms & Conditions</span>
              </li>
              <li className="flex items-center space-x-2">
                <Award className="w-3.5 h-3.5" />
                <span className="hover:text-slate-300 cursor-pointer">Fair Play Policy</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Line */}
        <div className="mt-12 pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-600">
          <p>© {new Date().getFullYear()} Angry Cuckoo. All rights reserved.</p>
          <p className="flex items-center mt-4 sm:mt-0">
            Crafted with <Heart className="w-3 h-3 text-red-500 mx-1 fill-red-500" /> for ultimate slingshot madness
          </p>
        </div>
      </div>
    </footer>
  );
}
