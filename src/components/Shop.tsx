import React from 'react';
import { Coins, Check, Sparkles, ShoppingBag, Eye } from 'lucide-react';
import { UserProfile, ShopItem } from '../types';
import { gameStore, INITIAL_SHOP_ITEMS } from '../lib/gameStore';

interface ShopProps {
  user: UserProfile;
  onUpdateUser: (profile: UserProfile) => void;
}

export default function Shop({ user, onUpdateUser }: ShopProps) {
  const [activeCategory, setActiveCategory] = React.useState<'skin' | 'theme' | 'trail'>('skin');
  const [purchaseError, setPurchaseError] = React.useState<string | null>(null);
  const [purchaseSuccess, setPurchaseSuccess] = React.useState<string | null>(null);

  const shopItems = INITIAL_SHOP_ITEMS.filter(item => item.type === activeCategory);

  const handleAction = (item: ShopItem) => {
    setPurchaseError(null);
    setPurchaseSuccess(null);

    const isBought = user.purchasedSkins.includes(item.id);

    if (isBought) {
      // Equip item
      const profile = gameStore.getUserProfile();
      if (item.type === 'skin') {
        profile.currentSkin = item.id;
        profile.avatar = item.emoji; // sync skin emoji
      }
      gameStore.setUserProfile(profile);
      onUpdateUser(profile);
      setPurchaseSuccess(`Equipped ${item.name}!`);
    } else {
      // Buy item
      if (user.totalCoins < item.price) {
        setPurchaseError(`Insufficient coins! Complete more levels to earn gold.`);
        return;
      }

      const success = gameStore.purchaseItem(item.id, item.price, item.type);
      if (success) {
        // Equip immediately after buying
        const profile = gameStore.getUserProfile();
        if (item.type === 'skin') {
          profile.currentSkin = item.id;
          profile.avatar = item.emoji;
        }
        gameStore.setUserProfile(profile);
        onUpdateUser(profile);
        setPurchaseSuccess(`Successfully purchased and equipped ${item.name}!`);
      } else {
        setPurchaseError("Purchase failed. Please try again.");
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#87CEEB] dark:bg-slate-950 text-slate-800 dark:text-slate-200 font-sans py-10 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500/10 dark:bg-red-500/5 rounded-full filter blur-3xl pointer-events-none"></div>

      <div className="max-w-5xl mx-auto space-y-8 relative z-10">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 bg-white/30 dark:bg-slate-900/60 glass dark:glass-dark border border-white/50 dark:border-slate-800/80 p-6 rounded-3xl shadow-xl">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-8 h-8 text-orange-600 dark:text-amber-500" />
              <h1 className="text-2xl sm:text-4xl font-black font-display text-slate-900 dark:text-white uppercase tracking-tight">Outfitters & Accessories</h1>
            </div>
            <p className="text-slate-700 dark:text-slate-400 text-sm font-display font-bold">
              Use gold coins earned from demolishing squirrel towers to customize your launchers and backgrounds.
            </p>
          </div>

          {/* Current Coin display */}
          <div className="flex items-center space-x-2 bg-white/55 dark:bg-slate-950 px-5 py-2.5 rounded-2xl border border-white/60 dark:border-slate-800 text-orange-600 dark:text-yellow-400 font-mono text-lg font-black shadow-inner">
            <Coins className="w-5 h-5 text-orange-500 dark:text-yellow-500" />
            <span>{user.totalCoins}</span>
          </div>
        </div>

        {/* Error/Success Feedback Alerts */}
        {purchaseError && (
          <div className="p-4 bg-red-950/20 border border-red-500/40 text-red-800 dark:text-red-300 text-sm rounded-2xl font-medium font-display">
            {purchaseError}
          </div>
        )}
        {purchaseSuccess && (
          <div className="p-4 bg-emerald-950/20 border border-emerald-500/40 text-emerald-800 dark:text-emerald-300 text-sm rounded-2xl flex items-center gap-2 font-medium font-display">
            <Check className="w-5 h-5 text-emerald-600 dark:text-emerald-500" />
            <span>{purchaseSuccess}</span>
          </div>
        )}

        {/* Category switcher */}
        <div className="flex bg-white/30 dark:bg-slate-900/60 glass dark:glass-dark p-1.5 rounded-2xl border border-white/40 dark:border-slate-800/80 max-w-md gap-2 shadow-md">
          {(['skin', 'theme', 'trail'] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setActiveCategory(cat);
                setPurchaseError(null);
                setPurchaseSuccess(null);
              }}
              className={`flex-1 py-3 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer font-display ${
                activeCategory === cat
                  ? 'bg-orange-500 text-white shadow-md btn-tactile-orange border-b-2 border-orange-700'
                  : 'text-slate-700 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {cat === 'skin' ? 'Cuckoo Skins' : cat === 'theme' ? 'Mountain Themes' : 'Launch Trails'}
            </button>
          ))}
        </div>

        {/* Shop Items Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {shopItems.map((item) => {
            const isBought = user.purchasedSkins.includes(item.id);
            const isActive = item.type === 'skin' 
              ? user.currentSkin === item.id
              : false; // only skin equipping is simulated live right now

            return (
              <div 
                key={item.id} 
                id={`shop-item-card-${item.id}`}
                className={`bg-white/20 dark:bg-slate-900/40 glass dark:glass-dark p-6 rounded-3xl border transition-all flex flex-col justify-between shadow-md ${
                  isActive 
                    ? 'border-orange-500 dark:border-amber-500/50 shadow-lg' 
                    : 'border-white/30 dark:border-slate-800/80 hover:border-orange-400 dark:hover:border-slate-700'
                }`}
              >
                <div className="space-y-4">
                  
                  {/* Aspect Display Box */}
                  <div className="h-32 rounded-2xl bg-white/40 dark:bg-slate-950 flex items-center justify-center text-5xl relative border border-white/50 dark:border-slate-800/60 overflow-hidden shadow-inner">
                    <span className="relative z-10">{item.emoji}</span>
                    <div className="absolute inset-0 bg-gradient-to-t from-white/10 dark:from-slate-900/40 to-transparent"></div>
                  </div>

                  <div className="space-y-1">
                    <h3 className="font-black font-display uppercase text-slate-900 dark:text-white text-base">{item.name}</h3>
                    <p className="text-slate-800 dark:text-slate-300 text-xs font-medium leading-relaxed min-h-[36px]">
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Price and equip bar */}
                <div className="mt-6 pt-4 border-t border-white/40 dark:border-slate-800/80 flex items-center justify-between gap-4">
                  {!isBought ? (
                    <>
                      <div className="flex items-center gap-1 font-mono text-sm text-orange-600 dark:text-yellow-400 font-black">
                        <Coins className="w-4 h-4 text-orange-500 dark:text-yellow-500" />
                        <span>{item.price}</span>
                      </div>
                      <button
                        onClick={() => handleAction(item)}
                        className="px-4 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider btn-tactile-slate bg-[#334155] hover:bg-[#475569] text-white border-2 border-[#1e293b] cursor-pointer"
                      >
                        Buy Outfit
                      </button>
                    </>
                  ) : (
                    <>
                      <span className="text-xs text-emerald-600 dark:text-emerald-400 font-black uppercase font-display flex items-center gap-1">
                        <Check className="w-4 h-4" /> Owned
                      </span>
                      {isActive ? (
                        <span className="text-xs px-3.5 py-1.5 rounded-xl bg-orange-500/10 dark:bg-amber-500/10 text-orange-600 dark:text-amber-400 border border-orange-500/20 dark:border-amber-500/20 font-black uppercase tracking-widest font-display">
                          Active
                        </span>
                      ) : (
                        <button
                          onClick={() => handleAction(item)}
                          className="px-4 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider btn-tactile-orange bg-orange-500 hover:bg-orange-600 text-white cursor-pointer"
                        >
                          Equip
                        </button>
                      )}
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
