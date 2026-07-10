import { UserProfile, Achievement, ShopItem, GameLevel, GameSettings } from '../types';

export const INITIAL_USER: UserProfile = {
  username: "CuckooClimber",
  fullName: "Adventurer Jack",
  email: "adventurer@example.com",
  avatar: "🐦",
  level: 1,
  bestScore: 0,
  totalCoins: 250, // Start with some pocket coins to explore the shop
  gems: 5,
  currentSkin: "classic",
  purchasedSkins: ["classic"],
  achievementsCompleted: [],
  dailyRewardClaimedAt: null,
  streak: 0,
  gamesPlayed: 0,
  highestAltitude: 0,
};

export const INITIAL_ACHIEVEMENTS: Achievement[] = [
  { id: "first_smash", title: "First Smash", description: "Destroy your first block cage", maxProgress: 1, currentProgress: 0, iconName: "Hammer", rewardCoins: 15, completed: false },
  { id: "squirrel_hunter", title: "Egg Defender", description: "Knock down 10 egg-stealing squirrels", maxProgress: 10, currentProgress: 0, iconName: "Target", rewardCoins: 30, completed: false },
  { id: "coin_collector", title: "Coin Collector", description: "Collect 50 coins in levels", maxProgress: 50, currentProgress: 0, iconName: "Coins", rewardCoins: 25, completed: false },
  { id: "perfect_aim", title: "Perfect Jumper", description: "Complete a level with 3 stars", maxProgress: 1, currentProgress: 0, iconName: "Award", rewardCoins: 40, completed: false },
  { id: "summit_hero", title: "Summit Hero", description: "Complete the Summit Challenge level", maxProgress: 1, currentProgress: 0, iconName: "Crown", rewardCoins: 100, completed: false },
  { id: "big_spender", title: "High Five Champion", description: "Buy 3 custom cuckoo outfits from the shop", maxProgress: 3, currentProgress: 0, iconName: "ShoppingBag", rewardCoins: 50, completed: false },
];

export const INITIAL_SHOP_ITEMS: ShopItem[] = [
  { id: "classic", name: "Classic Cuckoo", price: 0, type: "skin", emoji: "🐦", description: "Your reliable brave red cuckoo bird" },
  { id: "viking", name: "Viking Cuckoo", price: 50, type: "skin", emoji: "🪶", description: "Fierce helmet skin with direct impact bonus visual" },
  { id: "ninja", name: "Ninja Cuckoo", price: 80, type: "skin", emoji: "🥷", description: "Quiet but deadly dark skin" },
  { id: "crown", name: "Golden King Cuckoo", price: 150, type: "skin", emoji: "👑", description: "Royally styled gold crown skin" },
  { id: "glasses", name: "Cyber Visor Cuckoo", price: 100, type: "skin", emoji: "😎", description: "Futuristic neon shades for high precision" },
  { id: "wizard", name: "Wizard Cuckoo", price: 120, type: "skin", emoji: "🧙", description: "Magic hat that leaves star sparkles" },
  
  { id: "forest_theme", name: "Sacred Forest Theme", price: 0, type: "theme", emoji: "🌲", description: "Classic green valley background" },
  { id: "sunset_theme", name: "Golden Sunset Theme", price: 60, type: "theme", emoji: "🌇", description: "Breathtaking orange sky mountain visuals" },
  { id: "volcanic_theme", name: "Molten Volcanic Theme", price: 120, type: "theme", emoji: "🌋", description: "Epic lava mountain backdrop" },

  { id: "default_trail", name: "Normal Trail", price: 0, type: "trail", emoji: "💨", description: "Simple white vapor smoke trail" },
  { id: "fire_trail", name: "Blazing Fire Trail", price: 70, type: "trail", emoji: "🔥", description: "Intense burning flame flight effects" },
  { id: "rainbow_trail", name: "Rainbow Trail", price: 100, type: "trail", emoji: "🌈", description: "Beautiful multicolored flight trajectory" }
];

export const INITIAL_LEVELS: GameLevel[] = [
  { id: "level_1", name: "Beginner Trail", difficulty: "Easy", unlocked: true, targetScore: 1200, highscore: 0, stars: 0, theme: "forest" },
  { id: "level_2", name: "Rocky Path", difficulty: "Medium", unlocked: false, targetScore: 2500, highscore: 0, stars: 0, theme: "rocky" },
  { id: "level_3", name: "Snow Mountain", difficulty: "Hard", unlocked: false, targetScore: 4000, highscore: 0, stars: 0, theme: "snow" },
  { id: "level_4", name: "Cloud Zone", difficulty: "Expert", unlocked: false, targetScore: 6000, highscore: 0, stars: 0, theme: "cloud" },
  { id: "level_5", name: "Summit Challenge", difficulty: "Insane", unlocked: false, targetScore: 8500, highscore: 0, stars: 0, theme: "summit" }
];

export const INITIAL_SETTINGS: GameSettings = {
  darkMode: false,
  musicVolume: 50,
  soundVolume: 75,
  language: "English",
  notificationsEnabled: true
};

// Keys
const KEYS = {
  USER: "angry_cuckoo_user_profile",
  ACHIEVEMENTS: "angry_cuckoo_achievements",
  LEVELS: "angry_cuckoo_levels",
  SETTINGS: "angry_cuckoo_settings",
  PURCHASED: "angry_cuckoo_purchased_items",
  SESSION: "angry_cuckoo_logged_in_user"
};

export const gameStore = {
  getLoggedInUser(): { email: string; username: string; fullName: string } | null {
    const data = localStorage.getItem(KEYS.SESSION);
    return data ? JSON.parse(data) : null;
  },

  setLoggedInUser(user: { email: string; username: string; fullName: string } | null) {
    if (user) {
      localStorage.setItem(KEYS.SESSION, JSON.stringify(user));
      // sync with user profile email
      const profile = this.getUserProfile();
      profile.email = user.email;
      profile.username = user.username;
      profile.fullName = user.fullName;
      this.setUserProfile(profile);
    } else {
      localStorage.removeItem(KEYS.SESSION);
    }
  },

  getUserProfile(): UserProfile {
    const data = localStorage.getItem(KEYS.USER);
    if (!data) {
      this.setUserProfile(INITIAL_USER);
      return INITIAL_USER;
    }
    return JSON.parse(data);
  },

  setUserProfile(user: UserProfile) {
    localStorage.setItem(KEYS.USER, JSON.stringify(user));
  },

  getAchievements(): Achievement[] {
    const data = localStorage.getItem(KEYS.ACHIEVEMENTS);
    if (!data) {
      this.setAchievements(INITIAL_ACHIEVEMENTS);
      return INITIAL_ACHIEVEMENTS;
    }
    return JSON.parse(data);
  },

  setAchievements(achievements: Achievement[]) {
    localStorage.setItem(KEYS.ACHIEVEMENTS, JSON.stringify(achievements));
  },

  getLevels(): GameLevel[] {
    const data = localStorage.getItem(KEYS.LEVELS);
    if (!data) {
      this.setLevels(INITIAL_LEVELS);
      return INITIAL_LEVELS;
    }
    return JSON.parse(data);
  },

  setLevels(levels: GameLevel[]) {
    localStorage.setItem(KEYS.LEVELS, JSON.stringify(levels));
  },

  getSettings(): GameSettings {
    const data = localStorage.getItem(KEYS.SETTINGS);
    if (!data) {
      this.setSettings(INITIAL_SETTINGS);
      return INITIAL_SETTINGS;
    }
    return JSON.parse(data);
  },

  setSettings(settings: GameSettings) {
    localStorage.setItem(KEYS.SETTINGS, JSON.stringify(settings));
  },

  // Helper actions
  updateScoreAndCoins(score: number, coins: number, levelId: string, stars: number) {
    const profile = this.getUserProfile();
    profile.gamesPlayed += 1;
    profile.totalCoins += coins;
    
    if (score > profile.bestScore) {
      profile.bestScore = score;
    }

    // Update level highscore
    const levels = this.getLevels();
    const levelIdx = levels.findIndex(l => l.id === levelId);
    if (levelIdx !== -1) {
      const currentLvl = levels[levelIdx];
      if (score > currentLvl.highscore) {
        currentLvl.highscore = score;
      }
      if (stars > currentLvl.stars) {
        currentLvl.stars = stars;
      }

      // Unlock next level if won
      if (stars > 0 && levelIdx < levels.length - 1) {
        levels[levelIdx + 1].unlocked = true;
        // Increment profile level if we beat our max level
        if (profile.level <= levelIdx + 1) {
          profile.level = levelIdx + 2;
        }
      }
    }
    this.setLevels(levels);

    // Track Achievements progress
    this.incrementAchievementProgress("first_smash", 1);
    this.incrementAchievementProgress("coin_collector", coins);
    if (stars === 3) {
      this.incrementAchievementProgress("perfect_aim", 1);
    }
    if (levelId === "level_5" && stars > 0) {
      this.incrementAchievementProgress("summit_hero", 1);
    }

    this.setUserProfile(profile);
  },

  incrementAchievementProgress(id: string, amount: number) {
    const achievements = this.getAchievements();
    const ach = achievements.find(a => a.id === id);
    if (ach && !ach.completed) {
      ach.currentProgress = Math.min(ach.maxProgress, ach.currentProgress + amount);
      if (ach.currentProgress >= ach.maxProgress) {
        ach.completed = true;
        
        // reward coins
        const profile = this.getUserProfile();
        profile.totalCoins += ach.rewardCoins;
        profile.achievementsCompleted.push(ach.id);
        this.setUserProfile(profile);
      }
      this.setAchievements(achievements);
    }
  },

  claimDailyReward(): { coins: number; gems: number; success: boolean } {
    const profile = this.getUserProfile();
    const now = new Date();
    
    if (profile.dailyRewardClaimedAt) {
      const lastClaim = new Date(profile.dailyRewardClaimedAt);
      const diffMs = now.getTime() - lastClaim.getTime();
      const diffHrs = diffMs / (1000 * 60 * 60);
      
      // If claimed within last 24 hours
      if (diffHrs < 24) {
        return { coins: 0, gems: 0, success: false };
      }
    }

    // Claim reward
    const coins = 100 + (profile.streak * 20);
    const gems = 1 + (profile.streak % 3 === 0 ? 1 : 0);
    
    profile.totalCoins += coins;
    profile.gems += gems;
    profile.streak += 1;
    profile.dailyRewardClaimedAt = now.toISOString();
    
    this.setUserProfile(profile);
    return { coins, gems, success: true };
  },

  purchaseItem(id: string, price: number, type: 'skin' | 'theme' | 'trail'): boolean {
    const profile = this.getUserProfile();
    if (profile.totalCoins < price) return false;

    profile.totalCoins -= price;
    profile.purchasedSkins.push(id);
    
    this.setUserProfile(profile);

    // Track purchase achievement progress
    const itemsPurchasedCount = profile.purchasedSkins.length - 1; // subtract default
    this.incrementAchievementProgress("big_spender", 1);

    return true;
  },

  resetStore() {
    localStorage.removeItem(KEYS.USER);
    localStorage.removeItem(KEYS.ACHIEVEMENTS);
    localStorage.removeItem(KEYS.LEVELS);
    localStorage.removeItem(KEYS.SETTINGS);
    localStorage.removeItem(KEYS.SESSION);
  }
};
