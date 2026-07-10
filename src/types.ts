export interface UserProfile {
  username: string;
  fullName: string;
  email: string;
  avatar: string;
  level: number;
  bestScore: number;
  totalCoins: number;
  gems: number;
  currentSkin: string;
  purchasedSkins: string[];
  achievementsCompleted: string[];
  dailyRewardClaimedAt: string | null;
  streak: number;
  gamesPlayed: number;
  highestAltitude: number;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  maxProgress: number;
  currentProgress: number;
  iconName: string;
  rewardCoins: number;
  completed: boolean;
}

export interface ShopItem {
  id: string;
  name: string;
  price: number;
  type: 'skin' | 'theme' | 'trail';
  emoji: string;
  description: string;
}

export interface GameLevel {
  id: string;
  name: string;
  difficulty: string;
  unlocked: boolean;
  targetScore: number;
  highscore: number;
  stars: number;
  theme: 'forest' | 'rocky' | 'snow' | 'cloud' | 'summit';
}

export interface GameSettings {
  darkMode: boolean;
  musicVolume: number;
  soundVolume: number;
  language: string;
  notificationsEnabled: boolean;
}
