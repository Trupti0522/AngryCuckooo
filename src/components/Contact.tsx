import React from 'react';
import { MessageSquare, Mail, Send, CheckCircle, HelpCircle } from 'lucide-react';

export default function Contact() {
  const [name, setName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [subject, setSubject] = React.useState('General Inquiry');
  const [message, setMessage] = React.useState('');
  const [success, setSuccess] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;
    
    setSuccess(true);
    setName('');
    setEmail('');
    setMessage('');
    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <div className="min-h-screen bg-[#87CEEB] dark:bg-slate-950 text-slate-800 dark:text-slate-200 font-sans py-10 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      
      {/* Background radial glows */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-orange-500/10 dark:bg-orange-500/5 rounded-full filter blur-3xl pointer-events-none"></div>

      <div className="max-w-4xl mx-auto space-y-10 relative z-10">
        
        {/* Title */}
        <div className="text-center space-y-2">
          <MessageSquare className="w-12 h-12 text-orange-600 dark:text-amber-400 mx-auto" />
          <h1 className="text-3xl sm:text-5xl font-black font-display text-slate-900 dark:text-white uppercase tracking-wider">
            Contact Cuckoo Headquarters
          </h1>
          <p className="text-slate-700 dark:text-slate-400 text-sm max-w-md mx-auto font-display font-bold">
            Have feedback on slingshot physics or mountain trails? Drop us a line below!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Left Column Message Form (7 cols) */}
          <div className="md:col-span-7 bg-white/30 dark:bg-slate-900/50 glass dark:glass-dark border border-white/50 dark:border-slate-800/40 p-6 sm:p-8 rounded-3xl space-y-6 shadow-xl">
            <h2 className="text-2xl font-black font-display text-slate-900 dark:text-white uppercase tracking-tight">Send Slinger Message</h2>

            {success && (
              <div className="bg-emerald-950/20 border border-emerald-500/40 p-4 rounded-xl flex items-center gap-3 text-emerald-800 dark:text-emerald-300 text-sm animate-fade-in font-medium">
                <CheckCircle className="w-5 h-5 text-emerald-600 dark:text-emerald-500 shrink-0" />
                <span>Your message was successfully shot over to our mod nest! We will respond in a jiffy.</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-xs font-black text-slate-700 dark:text-slate-400 uppercase tracking-widest font-display mb-1.5">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Jack Slinger"
                  className="w-full bg-white/50 dark:bg-slate-950/80 border border-white/60 dark:border-slate-800/80 focus:border-orange-500 dark:focus:border-amber-500 focus:outline-none rounded-xl px-4 py-3 text-sm text-slate-900 dark:text-white transition-all font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-black text-slate-700 dark:text-slate-400 uppercase tracking-widest font-display mb-1.5">
                  Your Email
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="jack@example.com"
                  className="w-full bg-white/50 dark:bg-slate-950/80 border border-white/60 dark:border-slate-800/80 focus:border-orange-500 dark:focus:border-amber-500 focus:outline-none rounded-xl px-4 py-3 text-sm text-slate-900 dark:text-white transition-all font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-black text-slate-700 dark:text-slate-400 uppercase tracking-widest font-display mb-1.5">
                  Subject
                </label>
                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full bg-white/50 dark:bg-slate-950/80 border border-white/60 dark:border-slate-800/80 focus:border-orange-500 dark:focus:border-amber-500 focus:outline-none rounded-xl px-4 py-3 text-sm text-slate-900 dark:text-white transition-all cursor-pointer font-medium"
                >
                  <option value="General Inquiry" className="text-slate-900">General Inquiry</option>
                  <option value="Bug Report" className="text-slate-900">Sling Physics Bug Report</option>
                  <option value="Level Suggestion" className="text-slate-900">New Level Suggestion</option>
                  <option value="Shop Outfit Ideas" className="text-slate-900">Outfit Customization Ideas</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-black text-slate-700 dark:text-slate-400 uppercase tracking-widest font-display mb-1.5">
                  Message Body
                </label>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Describe your suggestion or bug in detail..."
                  className="w-full bg-white/50 dark:bg-slate-950/80 border border-white/60 dark:border-slate-800/80 focus:border-orange-500 dark:focus:border-amber-500 focus:outline-none rounded-xl px-4 py-3 text-sm text-slate-900 dark:text-white transition-all resize-none font-medium"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 text-lg font-black uppercase tracking-wider btn-tactile-orange text-white shadow-lg flex items-center justify-center gap-2 cursor-pointer"
              >
                <Send className="w-5 h-5 fill-white stroke-white" />
                Sling Message
              </button>
            </form>
          </div>

          {/* Right Column Social Info (5 cols) */}
          <div className="md:col-span-5 space-y-6">
            
            {/* Contact details */}
            <div className="bg-white/20 dark:bg-slate-900/30 border border-white/30 dark:border-slate-800/30 p-6 rounded-2xl glass dark:glass-dark space-y-4 shadow-md">
              <h3 className="font-black font-display text-slate-900 dark:text-white text-base flex items-center gap-1.5 uppercase tracking-wide">
                <Mail className="w-5 h-5 text-orange-600 dark:text-amber-400" /> Slinger Helpdesk
              </h3>
              <p className="text-xs text-slate-800 dark:text-slate-400 leading-relaxed font-medium">
                Need quick response regarding account deletions or purchases? Shoot us a direct email. We respond within 24 hours.
              </p>
              <div className="text-sm font-mono font-black text-orange-600 dark:text-yellow-400 bg-white/40 dark:bg-slate-950/40 px-3 py-1.5 rounded-lg border border-white/45 dark:border-slate-800/50 inline-block">
                support@angrycuckoo.nest
              </div>
            </div>

            {/* Social communities */}
            <div className="bg-white/20 dark:bg-slate-900/30 border border-white/30 dark:border-slate-800/30 p-6 rounded-2xl glass dark:glass-dark space-y-4 shadow-md">
              <h3 className="font-black font-display text-slate-900 dark:text-white text-base uppercase tracking-wide">🌐 Slinger Communities</h3>
              <div className="space-y-3.5">
                <a 
                  href="#" 
                  className="flex items-center justify-between p-3.5 bg-white/50 dark:bg-slate-950/60 rounded-xl border border-white/60 dark:border-slate-800/80 hover:border-orange-500/40 dark:hover:border-slate-700 transition-colors cursor-pointer"
                >
                  <span className="text-xs text-slate-800 dark:text-slate-300 font-extrabold font-display">Twitter / X</span>
                  <span className="text-[11px] text-orange-600 dark:text-amber-400 font-mono font-black uppercase">@AngryCuckooGame</span>
                </a>
                <a 
                  href="#" 
                  className="flex items-center justify-between p-3.5 bg-white/50 dark:bg-slate-950/60 rounded-xl border border-white/60 dark:border-slate-800/80 hover:border-orange-500/40 dark:hover:border-slate-700 transition-colors cursor-pointer"
                >
                  <span className="text-xs text-slate-800 dark:text-slate-300 font-extrabold font-display">Discord Server</span>
                  <span className="text-[11px] text-purple-600 dark:text-purple-400 font-mono font-black uppercase">CuckooNestSlinger</span>
                </a>
                <a 
                  href="#" 
                  className="flex items-center justify-between p-3.5 bg-white/50 dark:bg-slate-950/60 rounded-xl border border-white/60 dark:border-slate-800/80 hover:border-orange-500/40 dark:hover:border-slate-700 transition-colors cursor-pointer"
                >
                  <span className="text-xs text-slate-800 dark:text-slate-300 font-extrabold font-display">YouTube channel</span>
                  <span className="text-[11px] text-red-600 dark:text-red-400 font-mono font-black uppercase">AngryCuckooTV</span>
                </a>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
