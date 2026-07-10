import React, { useRef, useEffect, useState } from 'react';
import { Play, RotateCcw, Volume2, VolumeX, Award, Shield, Zap, Sparkles, ChevronRight, ChevronLeft, CheckCircle } from 'lucide-react';
import { gameStore } from '../lib/gameStore';
import { GameLevel, UserProfile } from '../types';

interface GameCanvasProps {
  user: UserProfile;
  onUpdateUser: (profile: UserProfile) => void;
  setActiveTab: (tab: string) => void;
}

// Sound Synthesizer via Web Audio API
class GameAudio {
  private ctx: AudioContext | null = null;
  public enabled: boolean = true;

  constructor() {
    // Lazy initialized on first user interaction
  }

  private initCtx() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
  }

  playSlingPull() {
    if (!this.enabled) return;
    this.initCtx();
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(80, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(160, this.ctx.currentTime + 0.3);
    gain.gain.setValueAtTime(0.08, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.3);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.3);
  }

  playLaunch() {
    if (!this.enabled) return;
    this.initCtx();
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.type = 'sine';
    osc.frequency.setValueAtTime(200, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(600, this.ctx.currentTime + 0.25);
    gain.gain.setValueAtTime(0.15, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.25);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.25);
  }

  playPowerup() {
    if (!this.enabled) return;
    this.initCtx();
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(400, this.ctx.currentTime);
    osc.frequency.setValueAtTime(600, this.ctx.currentTime + 0.08);
    osc.frequency.setValueAtTime(900, this.ctx.currentTime + 0.16);
    gain.gain.setValueAtTime(0.12, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.3);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.3);
  }

  playSmash(type: 'wood' | 'ice' | 'stone') {
    if (!this.enabled) return;
    this.initCtx();
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    
    if (type === 'ice') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(1200, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(80, this.ctx.currentTime + 0.15);
      gain.gain.setValueAtTime(0.15, this.ctx.currentTime);
    } else if (type === 'wood') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(150, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(40, this.ctx.currentTime + 0.2);
      gain.gain.setValueAtTime(0.2, this.ctx.currentTime);
    } else { // stone
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(80, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(20, this.ctx.currentTime + 0.3);
      gain.gain.setValueAtTime(0.25, this.ctx.currentTime);
    }
    gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.3);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.3);
  }

  playCoin() {
    if (!this.enabled) return;
    this.initCtx();
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.type = 'sine';
    osc.frequency.setValueAtTime(987.77, this.ctx.currentTime); // B5
    osc.frequency.setValueAtTime(1318.51, this.ctx.currentTime + 0.08); // E6
    gain.gain.setValueAtTime(0.1, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.35);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.35);
  }

  playExplode() {
    if (!this.enabled) return;
    this.initCtx();
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(100, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(20, this.ctx.currentTime + 0.5);
    gain.gain.setValueAtTime(0.3, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.5);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.5);
  }

  playVictory() {
    if (!this.enabled) return;
    this.initCtx();
    if (!this.ctx) return;
    const notes = [261.63, 329.63, 392.00, 523.25, 659.25, 783.99, 1046.50]; // C Major scale arpeggio
    notes.forEach((freq, idx) => {
      const osc = this.ctx!.createOscillator();
      const gain = this.ctx!.createGain();
      osc.connect(gain);
      gain.connect(this.ctx!.destination);
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, this.ctx!.currentTime + idx * 0.1);
      gain.gain.setValueAtTime(0.1, this.ctx!.currentTime + idx * 0.1);
      gain.gain.exponentialRampToValueAtTime(0.01, this.ctx!.currentTime + idx * 0.1 + 0.4);
      osc.start(this.ctx!.currentTime + idx * 0.1);
      osc.stop(this.ctx!.currentTime + idx * 0.1 + 0.4);
    });
  }
}

// Game entity models
interface PhysicsObject {
  x: number;
  y: number;
  vx: number;
  vy: number;
}

interface Bird extends PhysicsObject {
  radius: number;
  mass: number;
  color: string;
  emoji: string;
  type: 'red' | 'yellow' | 'blue' | 'black';
  isLaunched: boolean;
  isDead: boolean;
  powerUsed: boolean;
  trail: { x: number; y: number }[];
}

interface Block extends PhysicsObject {
  id: string;
  width: number;
  height: number;
  type: 'wood' | 'ice' | 'stone';
  hp: number;
  maxHp: number;
  angle: number;
}

interface Target extends PhysicsObject {
  id: string;
  radius: number;
  isDead: boolean;
  hp: number;
}

interface Collectible {
  id: string;
  x: number;
  y: number;
  radius: number;
  type: 'coin' | 'gem';
  collected: boolean;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  size: number;
  alpha: number;
  decay: number;
}

const sfx = new GameAudio();

export default function GameCanvas({ user, onUpdateUser, setActiveTab }: GameCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  
  // Levels config from store
  const [levels, setLevels] = useState<GameLevel[]>([]);
  const [currentLevelIdx, setCurrentLevelIdx] = useState(0);
  const currentLevel = levels[currentLevelIdx];

  // Game play metrics
  const [score, setScore] = useState(0);
  const [coinsCollected, setCoinsCollected] = useState(0);
  const [livesRemaining, setLivesRemaining] = useState(3);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [gameState, setGameState] = useState<'aiming' | 'flying' | 'celebrating' | 'failed' | 'paused'>('aiming');

  // Performance & stability refs
  const scoreRef = useRef(0);
  const coinsCollectedRef = useRef(0);
  const winTriggeredRef = useRef(false);
  const lastInitializedLevelIdxRef = useRef<number | null>(null);

  const addScore = (amount: number) => {
    scoreRef.current += amount;
    setScore(scoreRef.current);
  };

  const addCoins = (amount: number) => {
    coinsCollectedRef.current += amount;
    setCoinsCollected(coinsCollectedRef.current);
  };

  // Slingshot variables
  const slingCenter = { x: 120, y: 330 };
  const maxSlingStretch = 80;

  // Live game entities
  const birdsListRef = useRef<Bird[]>([]);
  const activeBirdIdxRef = useRef<number>(0);
  const blocksRef = useRef<Block[]>([]);
  const targetsRef = useRef<Target[]>([]);
  const collectiblesRef = useRef<Collectible[]>([]);
  const particlesRef = useRef<Particle[]>([]);
  const highFivePosRef = useRef<{ x: number; y: number }>({ x: 740, y: 220 });

  // Mouse / Touch Dragging State
  const dragStartRef = useRef<{ x: number; y: number } | null>(null);
  const isDraggingRef = useRef(false);
  const dragCurrentRef = useRef<{ x: number; y: number }>({ x: 120, y: 330 });

  // Animation Loop Ref
  const requestRef = useRef<number | null>(null);

  useEffect(() => {
    setLevels(gameStore.getLevels());
    sfx.enabled = soundEnabled;
  }, [soundEnabled, user]);

  useEffect(() => {
    if (levels.length > 0) {
      if (lastInitializedLevelIdxRef.current !== currentLevelIdx) {
        initLevel();
      }
    }
  }, [levels, currentLevelIdx]);

  const initLevel = () => {
    if (levels.length === 0) return;
    const lvl = levels[currentLevelIdx];
    
    // Clear dragging and transient states
    isDraggingRef.current = false;
    dragStartRef.current = null;
    dragCurrentRef.current = { x: slingCenter.x, y: slingCenter.y };
    
    // Clear lists
    particlesRef.current = [];
    scoreRef.current = 0;
    coinsCollectedRef.current = 0;
    winTriggeredRef.current = false;
    lastInitializedLevelIdxRef.current = currentLevelIdx;
    
    setScore(0);
    setCoinsCollected(0);
    setLivesRemaining(3);
    setGameState('aiming');
    
    // Setup Birds (3 birds of different types)
    const birdTypes: ('red' | 'yellow' | 'blue' | 'black')[] = ['red', 'yellow', 'blue'];
    if (lvl.difficulty === 'Hard' || lvl.difficulty === 'Expert' || lvl.difficulty === 'Insane') {
      birdTypes[2] = 'black';
    }
    if (lvl.difficulty === 'Insane') {
      birdTypes[1] = 'yellow';
      birdTypes[2] = 'black';
    }

    birdsListRef.current = birdTypes.map((type, index) => {
      let color = '#ef4444'; // red
      let emoji = '🐦';
      let mass = 1;
      if (type === 'yellow') {
        color = '#eab308';
        emoji = '💛';
        mass = 0.8;
      } else if (type === 'blue') {
        color = '#3b82f6';
        emoji = '💙';
        mass = 0.5;
      } else if (type === 'black') {
        color = '#1e293b';
        emoji = '💣';
        mass = 2.5;
      }

      return {
        x: slingCenter.x,
        y: slingCenter.y,
        vx: 0,
        vy: 0,
        radius: type === 'black' ? 18 : 14,
        mass,
        color,
        emoji,
        type,
        isLaunched: false,
        isDead: false,
        powerUsed: false,
        trail: [],
      };
    });

    activeBirdIdxRef.current = 0;

    // Load level specific layout blocks & targets & coins
    generateBlocksAndTargets(lvl);
  };

  const generateBlocksAndTargets = (lvl: GameLevel) => {
    const blocks: Block[] = [];
    const targets: Target[] = [];
    const collectibles: Collectible[] = [];

    // Helper to generate blocks
    const addBlock = (id: string, x: number, y: number, w: number, h: number, type: 'wood' | 'ice' | 'stone') => {
      let hp = 100;
      if (type === 'ice') hp = 40;
      if (type === 'stone') hp = 250;
      blocks.push({ id, x, y, width: w, height: h, type, hp, maxHp: hp, vx: 0, vy: 0, angle: 0 });
    };

    // Helper to add target squirrels
    const addSquirrel = (id: string, x: number, y: number) => {
      targets.push({ id, x, y, radius: 15, vx: 0, vy: 0, isDead: false, hp: 50 });
    };

    // Helper to add coins and gems
    const addCoin = (id: string, x: number, y: number) => {
      collectibles.push({ id, x, y, radius: 8, type: 'coin', collected: false });
    };
    const addGem = (id: string, x: number, y: number) => {
      collectibles.push({ id, x, y, radius: 10, type: 'gem', collected: false });
    };

    if (lvl.id === 'level_1') { // Beginner Trail (Wood)
      // Wooden tower
      addBlock('b1', 550, 360, 20, 80, 'wood');
      addBlock('b2', 630, 360, 20, 80, 'wood');
      addBlock('b3', 590, 310, 100, 15, 'wood');
      addSquirrel('t1', 590, 285);
      
      addCoin('c1', 510, 380);
      addCoin('c2', 670, 380);
    } else if (lvl.id === 'level_2') { // Rocky Path (Wood + Ice)
      // High Ice pillars, stone foundation
      addBlock('b_f', 580, 390, 140, 20, 'wood');
      addBlock('b1', 530, 310, 18, 80, 'ice');
      addBlock('b2', 630, 310, 18, 80, 'ice');
      addBlock('b3', 580, 260, 120, 15, 'wood');
      
      // Upper mini cage
      addBlock('b4', 550, 210, 14, 50, 'wood');
      addBlock('b5', 610, 210, 14, 50, 'wood');
      addBlock('b6', 580, 180, 80, 12, 'ice');

      addSquirrel('t1', 580, 240);
      addSquirrel('t2', 580, 150);

      addCoin('c1', 580, 360);
      addGem('g1', 480, 280);
    } else if (lvl.id === 'level_3') { // Snow Mountain
      // Tall Ice structures on top of heavy stone base
      addBlock('stone_base1', 540, 370, 50, 40, 'stone');
      addBlock('stone_base2', 640, 370, 50, 40, 'stone');
      
      addBlock('b1', 540, 290, 15, 80, 'ice');
      addBlock('b2', 640, 290, 15, 80, 'ice');
      addBlock('roof1', 590, 240, 120, 15, 'wood');

      addBlock('b3', 590, 190, 15, 60, 'ice');
      addSquirrel('t1', 590, 150);
      addSquirrel('t2', 540, 330);
      addSquirrel('t3', 640, 330);

      addCoin('c1', 480, 380);
      addCoin('c2', 700, 380);
      addGem('g1', 590, 210);
    } else if (lvl.id === 'level_4') { // Cloud Zone
      // Floating Cloud structure (floating wood + ice block tower)
      addBlock('cloud_foundation', 580, 290, 140, 20, 'stone');
      addBlock('c_left', 530, 230, 18, 60, 'wood');
      addBlock('c_right', 630, 230, 18, 60, 'wood');
      addBlock('c_roof', 580, 190, 120, 15, 'ice');

      addSquirrel('t1', 580, 260);
      addSquirrel('t2', 580, 160);

      // floating floating coins
      addCoin('c1', 460, 220);
      addCoin('c2', 700, 220);
      addGem('g1', 580, 350);
    } else { // Summit Challenge
      // Massive fort
      addBlock('s_base_l', 510, 370, 40, 50, 'stone');
      addBlock('s_base_r', 670, 370, 40, 50, 'stone');
      addBlock('s_slab1', 590, 330, 200, 20, 'stone');

      addBlock('s_pillar_l', 540, 260, 18, 100, 'wood');
      addBlock('s_pillar_r', 640, 260, 18, 100, 'wood');
      addBlock('s_slab2', 590, 200, 140, 15, 'wood');

      addBlock('s_top', 590, 150, 15, 60, 'ice');
      addSquirrel('t_boss', 590, 110);
      addSquirrel('t_minion1', 540, 300);
      addSquirrel('t_minion2', 640, 300);

      addCoin('c1', 450, 380);
      addCoin('c2', 730, 380);
      addGem('g1', 590, 270);
    }

    blocksRef.current = blocks;
    targetsRef.current = targets;
    collectiblesRef.current = collectibles;

    // Reposition highfive cuckoo at top peak
    highFivePosRef.current = { x: 740, y: 150 };
  };

  // Trajectory dot calculations
  const calculateTrajectory = (): { x: number; y: number }[] => {
    const activeBird = birdsListRef.current[activeBirdIdxRef.current];
    if (!activeBird || !isDraggingRef.current) return [];

    const dx = slingCenter.x - dragCurrentRef.current.x;
    const dy = slingCenter.y - dragCurrentRef.current.y;
    
    // Slingshot spring force multiplier
    const speedMultiplier = 0.16;
    const vx = dx * speedMultiplier;
    const vy = dy * speedMultiplier;

    const dots: { x: number; y: number }[] = [];
    const gravity = 0.28;
    
    // Calculate coordinates for t = 0 to 40 frames
    for (let t = 0; t < 35; t += 2) {
      const px = slingCenter.x + vx * t;
      const py = slingCenter.y + vy * t + 0.5 * gravity * t * t;
      // boundary check
      if (px > 800 || py > 420) break;
      dots.push({ x: px, y: py });
    }
    return dots;
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (gameState !== 'aiming') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;

    // Check if clicked near the active bird at slingshot
    const activeBird = birdsListRef.current[activeBirdIdxRef.current];
    if (!activeBird) return;

    const dist = Math.hypot(mx - activeBird.x, my - activeBird.y);
    if (dist < 40) {
      isDraggingRef.current = true;
      dragStartRef.current = { x: mx, y: my };
      dragCurrentRef.current = { x: mx, y: my };
      sfx.playSlingPull();
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDraggingRef.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    let mx = e.clientX - rect.left;
    let my = e.clientY - rect.top;

    // Constrain elastic drag pull distance
    const dist = Math.hypot(mx - slingCenter.x, my - slingCenter.y);
    if (dist > maxSlingStretch) {
      const angle = Math.atan2(my - slingCenter.y, mx - slingCenter.x);
      mx = slingCenter.x + Math.cos(angle) * maxSlingStretch;
      my = slingCenter.y + Math.sin(angle) * maxSlingStretch;
    }

    dragCurrentRef.current = { x: mx, y: my };

    // Update active bird position to follow drag
    const activeBird = birdsListRef.current[activeBirdIdxRef.current];
    if (activeBird) {
      activeBird.x = mx;
      activeBird.y = my;
    }
  };

  const handleMouseUp = () => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;

    const activeBird = birdsListRef.current[activeBirdIdxRef.current];
    if (!activeBird) return;

    // Calculate velocity based on release stretch vector
    const dx = slingCenter.x - dragCurrentRef.current.x;
    const dy = slingCenter.y - dragCurrentRef.current.y;
    
    const speedMultiplier = 0.16;
    activeBird.vx = dx * speedMultiplier;
    activeBird.vy = dy * speedMultiplier;
    activeBird.isLaunched = true;

    setGameState('flying');
    sfx.playLaunch();
  };

  // Handle mobile touch coordinates
  const handleTouchStart = (e: React.TouchEvent<HTMLCanvasElement>) => {
    if (gameState !== 'aiming') return;
    const canvas = canvasRef.current;
    if (!canvas || e.touches.length === 0) return;
    const rect = canvas.getBoundingClientRect();
    const mx = e.touches[0].clientX - rect.left;
    const my = e.touches[0].clientY - rect.top;

    const activeBird = birdsListRef.current[activeBirdIdxRef.current];
    if (!activeBird) return;

    const dist = Math.hypot(mx - activeBird.x, my - activeBird.y);
    if (dist < 40) {
      isDraggingRef.current = true;
      dragStartRef.current = { x: mx, y: my };
      dragCurrentRef.current = { x: mx, y: my };
      sfx.playSlingPull();
    }
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDraggingRef.current || e.touches.length === 0) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    let mx = e.touches[0].clientX - rect.left;
    let my = e.touches[0].clientY - rect.top;

    const dist = Math.hypot(mx - slingCenter.x, my - slingCenter.y);
    if (dist > maxSlingStretch) {
      const angle = Math.atan2(my - slingCenter.y, mx - slingCenter.x);
      mx = slingCenter.x + Math.cos(angle) * maxSlingStretch;
      my = slingCenter.y + Math.sin(angle) * maxSlingStretch;
    }

    dragCurrentRef.current = { x: mx, y: my };

    const activeBird = birdsListRef.current[activeBirdIdxRef.current];
    if (activeBird) {
      activeBird.x = mx;
      activeBird.y = my;
    }
  };

  // Trigger Cuckoo Mid-Air Powers on canvas tap/click while flying
  const handleCanvasClickPower = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (gameState !== 'flying') return;
    const activeBird = birdsListRef.current[activeBirdIdxRef.current];
    if (!activeBird || activeBird.isDead || activeBird.powerUsed) return;

    triggerBirdPower(activeBird);
  };

  const triggerBirdPower = (bird: Bird) => {
    bird.powerUsed = true;
    sfx.playPowerup();

    // Spawn power sparkle particles
    for (let i = 0; i < 15; i++) {
      particlesRef.current.push({
        x: bird.x,
        y: bird.y,
        vx: (Math.random() - 0.5) * 6,
        vy: (Math.random() - 0.5) * 6,
        color: bird.type === 'yellow' ? '#facc15' : bird.type === 'blue' ? '#60a5fa' : '#f87171',
        size: Math.random() * 5 + 2,
        alpha: 1,
        decay: 0.03
      });
    }

    if (bird.type === 'red') {
      // Small horizontal impulse forward
      bird.vx += 3.5;
    } else if (bird.type === 'yellow') {
      // Massive yellow piercing rocket boost!
      bird.vx *= 2.0;
      bird.vy *= 0.5; // flatten trajectory
    } else if (bird.type === 'blue') {
      // Split into 3! We keep the original, and spawn 2 new sub-birds in the list!
      const splitAngle = 0.25; // radians offset
      const speed = Math.hypot(bird.vx, bird.vy);
      const angle = Math.atan2(bird.vy, bird.vx);

      // Bird 2 (higher split)
      const b2: Bird = {
        ...bird,
        vx: Math.cos(angle + splitAngle) * speed,
        vy: Math.sin(angle + splitAngle) * speed,
        powerUsed: true,
        radius: 11,
        emoji: '🐤'
      };

      // Bird 3 (lower split)
      const b3: Bird = {
        ...bird,
        vx: Math.cos(angle - splitAngle) * speed,
        vy: Math.sin(angle - splitAngle) * speed,
        powerUsed: true,
        radius: 11,
        emoji: '🐤'
      };

      // Push into current live birds list
      birdsListRef.current.push(b2, b3);
    } else if (bird.type === 'black') {
      // Explode! Exerts shockwave forces on all nearby blocks and targets
      sfx.playExplode();
      const explosionRadius = 140;
      const explosionForce = 9;

      // Damage blocks in radius
      blocksRef.current.forEach(block => {
        const dx = block.x - bird.x;
        const dy = block.y - bird.y;
        const dist = Math.hypot(dx, dy);
        if (dist < explosionRadius) {
          const factor = (explosionRadius - dist) / explosionRadius;
          const damage = factor * 180;
          block.hp -= damage;

          // Push blocks away
          const angle = Math.atan2(dy, dx);
          block.vx += Math.cos(angle) * explosionForce * factor;
          block.vy += Math.sin(angle) * explosionForce * factor;
        }
      });

      // Defeat squirrels in radius
      targetsRef.current.forEach(target => {
        const dx = target.x - bird.x;
        const dy = target.y - bird.y;
        const dist = Math.hypot(dx, dy);
        if (dist < explosionRadius) {
          const factor = (explosionRadius - dist) / explosionRadius;
          target.hp -= factor * 100;
          
          const angle = Math.atan2(dy, dx);
          target.vx += Math.cos(angle) * explosionForce * factor;
          target.vy += Math.sin(angle) * explosionForce * factor;
        }
      });

      // Visual flash shockwave particles
      for (let i = 0; i < 30; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 8 + 2;
        particlesRef.current.push({
          x: bird.x,
          y: bird.y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          color: Math.random() > 0.4 ? '#f97316' : '#ef4444',
          size: Math.random() * 8 + 4,
          alpha: 1,
          decay: 0.02
        });
      }

      // Mark the bomb cuckoo as exploded/dead
      bird.isDead = true;
    }
  };

  // Main Loop logic (physics and rendering)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let localScore = score;
    let localCoins = coinsCollected;

    const gameLoop = () => {
      // 1. UPDATE PHYSICS
      const gravity = 0.28;

      // Update Birds
      birdsListRef.current.forEach((bird, bIdx) => {
        if (bird.isLaunched && !bird.isDead) {
          // Apply gravity
          bird.vy += gravity;
          bird.x += bird.vx;
          bird.y += bird.vy;

          // Add trail
          if (Math.random() > 0.5) {
            bird.trail.push({ x: bird.x, y: bird.y });
            if (bird.trail.length > 15) bird.trail.shift();
          }

          // Ground collision
          if (bird.y > 400 - bird.radius) {
            bird.y = 400 - bird.radius;
            bird.vx *= 0.6; // friction
            bird.vy = -bird.vy * 0.4; // bounce
            if (Math.abs(bird.vx) < 0.2) {
              bird.isDead = true;
            }
          }

          // Boundary death check
          if (bird.x > 800 + bird.radius || bird.x < -bird.radius) {
            bird.isDead = true;
          }

          // Collect collectibles
          collectiblesRef.current.forEach(c => {
            if (!c.collected) {
              const dist = Math.hypot(c.x - bird.x, c.y - bird.y);
              if (dist < bird.radius + c.radius) {
                c.collected = true;
                sfx.playCoin();
                if (c.type === 'coin') {
                  addCoins(15);
                  addScore(200);
                } else {
                  addCoins(40);
                  addScore(800);
                }
                
                // sparkles
                for (let i = 0; i < 8; i++) {
                  particlesRef.current.push({
                    x: c.x, y: c.y,
                    vx: (Math.random() - 0.5) * 3,
                    vy: (Math.random() - 0.5) * 3,
                    color: '#fbbf24',
                    size: Math.random() * 3 + 1.5,
                    alpha: 1,
                    decay: 0.04
                  });
                }
              }
            }
          });

          // Bird hitting blocks
          blocksRef.current.forEach(block => {
            if (block.hp > 0) {
              // Simple AABB vs Circle check
              const closestX = Math.max(block.x - block.width / 2, Math.min(bird.x, block.x + block.width / 2));
              const closestY = Math.max(block.y - block.height / 2, Math.min(bird.y, block.y + block.height / 2));
              
              const distanceX = bird.x - closestX;
              const distanceY = bird.y - closestY;
              const distanceSquared = (distanceX * distanceX) + (distanceY * distanceY);

              if (distanceSquared < bird.radius * bird.radius) {
                // Collision! Calculate kinetic energy / impact force
                const speed = Math.hypot(bird.vx, bird.vy);
                const damage = speed * bird.mass * 18;
                block.hp -= damage;

                sfx.playSmash(block.type);

                // Transfer some velocity to block
                block.vx += bird.vx * 0.25 * (bird.mass / (block.type === 'stone' ? 5 : block.type === 'wood' ? 2 : 1));
                block.vy += bird.vy * 0.25 * (bird.mass / (block.type === 'stone' ? 5 : block.type === 'wood' ? 2 : 1));

                // Bounce bird
                bird.vx = -bird.vx * 0.35;
                bird.vy = -bird.vy * 0.35;

                // Spawn crack particles
                const pColor = block.type === 'wood' ? '#854d0e' : block.type === 'ice' ? '#93c5fd' : '#64748b';
                for (let i = 0; i < 6; i++) {
                  particlesRef.current.push({
                    x: closestX,
                    y: closestY,
                    vx: (Math.random() - 0.5) * 5,
                    vy: (Math.random() - 0.5) * 5,
                    color: pColor,
                    size: Math.random() * 4 + 2,
                    alpha: 1,
                    decay: 0.04
                  });
                }

                // If block destroyed
                if (block.hp <= 0) {
                  addScore(block.type === 'stone' ? 500 : block.type === 'wood' ? 250 : 150);
                }
              }
            }
          });

          // Bird hitting targets
          targetsRef.current.forEach(target => {
            if (!target.isDead) {
              const dist = Math.hypot(target.x - bird.x, target.y - bird.y);
              if (dist < bird.radius + target.radius) {
                target.hp -= Math.hypot(bird.vx, bird.vy) * 25;
                bird.vx = -bird.vx * 0.2;
                bird.vy = -bird.vy * 0.2;

                if (target.hp <= 0) {
                  target.isDead = true;
                  sfx.playSmash('wood');
                  addScore(1000);
                  
                  // score alert particles
                  for (let i = 0; i < 12; i++) {
                    particlesRef.current.push({
                      x: target.x, y: target.y,
                      vx: (Math.random() - 0.5) * 4,
                      vy: (Math.random() - 0.5) * 4 - 3,
                      color: '#f43f5e',
                      size: Math.random() * 4 + 2,
                      alpha: 1,
                      decay: 0.03
                    });
                  }
                }
              }
            }
          });
        }
      });

      // Update Blocks physics (sliding, falling, collisions)
      blocksRef.current.forEach((block, index) => {
        if (block.hp > 0) {
          // Apply gravity
          block.vy += gravity * 0.5;
          block.x += block.vx;
          block.y += block.vy;

          // Friction dampening
          block.vx *= 0.96;
          block.vy *= 0.96;

          // Ground landing
          const halfH = block.height / 2;
          if (block.y > 400 - halfH) {
            block.y = 400 - halfH;
            block.vy = 0;
            block.vx *= 0.8;
          }

          // Smash block if falling fast onto ground
          if (block.vy > 4.5) {
            block.hp -= block.vy * 10;
          }

          // Simple block-to-block stacking collision helper
          blocksRef.current.forEach((otherBlock, otherIdx) => {
            if (otherIdx !== index && otherBlock.hp > 0) {
              const dx = otherBlock.x - block.x;
              const dy = otherBlock.y - block.y;
              const combinedHalfW = (block.width + otherBlock.width) / 2;
              const combinedHalfH = (block.height + otherBlock.height) / 2;

              if (Math.abs(dx) < combinedHalfW && Math.abs(dy) < combinedHalfH) {
                // collision! Resolve stack overlapping
                const overlapX = combinedHalfW - Math.abs(dx);
                const overlapY = combinedHalfH - Math.abs(dy);

                if (overlapX < overlapY) {
                  const dir = dx > 0 ? 1 : -1;
                  block.x -= overlapX * 0.5 * dir;
                  otherBlock.x += overlapX * 0.5 * dir;
                  
                  // Transfer velocity
                  const tempVx = block.vx;
                  block.vx = otherBlock.vx * 0.5;
                  otherBlock.vx = tempVx * 0.5;
                } else {
                  const dir = dy > 0 ? 1 : -1;
                  block.y -= overlapY * 0.5 * dir;
                  otherBlock.y += overlapY * 0.5 * dir;

                  const tempVy = block.vy;
                  block.vy = otherBlock.vy * 0.5;
                  otherBlock.vy = tempVy * 0.5;
                }
              }
            }
          });

          // Block hitting targets
          targetsRef.current.forEach(target => {
            if (!target.isDead) {
              const dx = target.x - block.x;
              const dy = target.y - block.y;
              const halfW = block.width / 2;
              const halfH = block.height / 2;

              const closestX = Math.max(block.x - halfW, Math.min(target.x, block.x + halfW));
              const closestY = Math.max(block.y - halfH, Math.min(target.y, block.y + halfH));

              const distSq = (target.x - closestX) ** 2 + (target.y - closestY) ** 2;
              if (distSq < target.radius * target.radius) {
                // block hits target!
                const impact = Math.hypot(block.vx, block.vy) * 12;
                target.hp -= impact;
                if (target.hp <= 0) {
                  target.isDead = true;
                  addScore(1000);
                }
                
                // push target slightly
                target.vx += block.vx * 0.5;
                target.vy += block.vy * 0.5;
              }
            }
          });
        }
      });

      // Update Target Squirrels
      targetsRef.current.forEach(target => {
        if (!target.isDead) {
          // Apply gravity
          target.vy += gravity * 0.5;
          target.x += target.vx;
          target.y += target.vy;

          // Block support / collision resolution for target
          blocksRef.current.forEach(block => {
            if (block.hp > 0) {
              const halfW = block.width / 2;
              const halfH = block.height / 2;

              // Closest point on block to target
              const closestX = Math.max(block.x - halfW, Math.min(target.x, block.x + halfW));
              const closestY = Math.max(block.y - halfH, Math.min(target.y, block.y + halfH));

              const distanceX = target.x - closestX;
              const distanceY = target.y - closestY;
              const distance = Math.hypot(distanceX, distanceY);

              if (distance < target.radius) {
                const overlap = target.radius - distance;
                if (distance === 0) {
                  target.y -= target.radius + halfH;
                  target.vy = 0;
                } else {
                  const nx = distanceX / distance;
                  const ny = distanceY / distance;

                  target.x += nx * overlap;
                  target.y += ny * overlap;

                  // If standing on top of block, resolve support
                  if (ny < -0.5) {
                    target.vy = 0;
                    target.vx *= 0.8; // friction from standing on block
                  }
                }
              }
            }
          });

          // Ground limit
          if (target.y > 400 - target.radius) {
            target.y = 400 - target.radius;
            target.vy = 0;
            target.vx *= 0.8;
          }

          // If fell fast, damage/kill
          if (target.vy > 4.0) {
            target.hp -= target.vy * 12;
            if (target.hp <= 0) {
              target.isDead = true;
              addScore(1000);
            }
          }
        }
      });

      // Update Particles
      particlesRef.current.forEach((p, idx) => {
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= p.decay;
        if (p.alpha <= 0) {
          particlesRef.current.splice(idx, 1);
        }
      });

      // 2. CHECK WIN / LOSS STATE FLOWS
      const allTargetsDead = targetsRef.current.length > 0 && targetsRef.current.every(t => t.isDead);
      const activeBird = birdsListRef.current[activeBirdIdxRef.current];

      if (gameState === 'flying') {
        // If the flying bird has stopped moving or went off screen
        const birdStopped = activeBird && (activeBird.isDead || (Math.hypot(activeBird.vx, activeBird.vy) < 0.15 && activeBird.isLaunched));
        
        if (birdStopped) {
          // If all targets are dead -> WIN CELEBRATION
          if (allTargetsDead) {
            triggerWin();
          } else {
            // Next bird or Loss
            if (activeBirdIdxRef.current < birdsListRef.current.length - 1) {
              activeBirdIdxRef.current += 1;
              setLivesRemaining(prev => prev - 1);
              setGameState('aiming');
            } else {
              setGameState('failed');
            }
          }
        }
      } else if (gameState === 'aiming' && allTargetsDead) {
        triggerWin();
      }

      // 3. RENDER GAME SCENE
      ctx.clearRect(0, 0, 800, 450);

      // Sky Background gradient
      const skyGrad = ctx.createLinearGradient(0, 0, 0, 400);
      if (currentLevel?.theme === 'sunset') {
        skyGrad.addColorStop(0, '#f97316'); // deep orange
        skyGrad.addColorStop(1, '#fef08a'); // soft yellow
      } else if (currentLevel?.theme === 'volcanic') {
        skyGrad.addColorStop(0, '#111827'); // dark gray
        skyGrad.addColorStop(1, '#ef4444'); // lava orange
      } else if (currentLevel?.theme === 'snow') {
        skyGrad.addColorStop(0, '#38bdf8'); // cyan
        skyGrad.addColorStop(1, '#f1f5f9'); // snowy white
      } else { // forest
        skyGrad.addColorStop(0, '#60a5fa'); // sky blue
        skyGrad.addColorStop(1, '#dcfce7'); // pale green
      }
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, 800, 400);

      // Draw backdrop mountains
      ctx.fillStyle = currentLevel?.theme === 'volcanic' ? '#374151' : currentLevel?.theme === 'snow' ? '#cbd5e1' : '#15803d';
      ctx.globalAlpha = 0.25;
      ctx.beginPath();
      ctx.moveTo(0, 400);
      ctx.lineTo(200, 180);
      ctx.lineTo(400, 400);
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(300, 400);
      ctx.lineTo(550, 140);
      ctx.lineTo(800, 400);
      ctx.fill();
      ctx.globalAlpha = 1.0;

      // Draw Clouds
      ctx.fillStyle = '#ffffff';
      ctx.globalAlpha = 0.45;
      ctx.beginPath();
      ctx.arc(150, 80, 20, 0, Math.PI * 2);
      ctx.arc(180, 80, 25, 0, Math.PI * 2);
      ctx.arc(210, 80, 20, 0, Math.PI * 2);
      ctx.fill();

      ctx.beginPath();
      ctx.arc(600, 70, 15, 0, Math.PI * 2);
      ctx.arc(625, 70, 20, 0, Math.PI * 2);
      ctx.arc(650, 70, 15, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1.0;

      // Ground (emerald grass or grey rock)
      const groundGrad = ctx.createLinearGradient(0, 400, 0, 450);
      if (currentLevel?.theme === 'snow') {
        groundGrad.addColorStop(0, '#f8fafc');
        groundGrad.addColorStop(1, '#cbd5e1');
      } else if (currentLevel?.theme === 'volcanic') {
        groundGrad.addColorStop(0, '#1e293b');
        groundGrad.addColorStop(1, '#0f172a');
      } else {
        groundGrad.addColorStop(0, '#10b981'); // grass green
        groundGrad.addColorStop(1, '#047857');
      }
      ctx.fillStyle = groundGrad;
      ctx.fillRect(0, 400, 800, 50);

      // Draw Slingshot Structure
      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = 6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      // left prong
      ctx.moveTo(slingCenter.x - 12, slingCenter.y);
      ctx.lineTo(slingCenter.x - 12, slingCenter.y - 45);
      // right prong
      ctx.moveTo(slingCenter.x + 12, slingCenter.y);
      ctx.lineTo(slingCenter.x + 12, slingCenter.y - 45);
      // center trunk
      ctx.moveTo(slingCenter.x, slingCenter.y);
      ctx.lineTo(slingCenter.x, slingCenter.y + 70);
      ctx.stroke();

      // Draw collectibles
      collectiblesRef.current.forEach(c => {
        if (!c.collected) {
          ctx.beginPath();
          if (c.type === 'coin') {
            ctx.arc(c.x, c.y, c.radius, 0, Math.PI * 2);
            ctx.fillStyle = '#f59e0b';
            ctx.fill();
            ctx.lineWidth = 1.5;
            ctx.strokeStyle = '#ef4444';
            ctx.stroke();
            // coin inner mark
            ctx.fillStyle = '#ffffff';
            ctx.font = 'bold 9px sans-serif';
            ctx.fillText('$', c.x - 3, c.y + 3);
          } else {
            // Gem crystal shape
            ctx.moveTo(c.x, c.y - 11);
            ctx.lineTo(c.x + 9, c.y);
            ctx.lineTo(c.x, c.y + 11);
            ctx.lineTo(c.x - 9, c.y);
            ctx.closePath();
            ctx.fillStyle = '#10b981';
            ctx.fill();
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      });

      // Draw Aim Trajectory Dots if dragging
      if (gameState === 'aiming' && isDraggingRef.current) {
        const dots = calculateTrajectory();
        ctx.fillStyle = 'rgba(255, 255, 255, 0.75)';
        dots.forEach(dot => {
          ctx.beginPath();
          ctx.arc(dot.x, dot.y, 3, 0, Math.PI * 2);
          ctx.fill();
        });

        // Draw slingshot rubber bands stretching to bird
        if (activeBird) {
          ctx.strokeStyle = '#1e293b';
          ctx.lineWidth = 4;
          // band 1
          ctx.beginPath();
          ctx.moveTo(slingCenter.x - 12, slingCenter.y - 40);
          ctx.lineTo(activeBird.x, activeBird.y);
          ctx.stroke();
          // band 2
          ctx.beginPath();
          ctx.moveTo(slingCenter.x + 12, slingCenter.y - 40);
          ctx.lineTo(activeBird.x, activeBird.y);
          ctx.stroke();
        }
      }

      // Draw Birds Trails
      birdsListRef.current.forEach(b => {
        if (b.isLaunched && b.trail.length > 0) {
          ctx.beginPath();
          ctx.strokeStyle = b.type === 'yellow' ? 'rgba(234, 179, 8, 0.35)' : b.type === 'blue' ? 'rgba(59, 130, 246, 0.35)' : 'rgba(255, 255, 255, 0.35)';
          ctx.lineWidth = 4;
          ctx.lineJoin = 'round';
          ctx.moveTo(b.trail[0].x, b.trail[0].y);
          for (let i = 1; i < b.trail.length; i++) {
            ctx.lineTo(b.trail[i].x, b.trail[i].y);
          }
          ctx.stroke();
        }
      });

      // Draw Live Birds (aiming/flying)
      birdsListRef.current.forEach((b, bIdx) => {
        // Draw queue birds at back base of slingshot
        if (!b.isLaunched) {
          if (bIdx === activeBirdIdxRef.current) {
            // Drawn on slingshot drag
            if (!isDraggingRef.current) {
              b.x = slingCenter.x;
              b.y = slingCenter.y - 10;
            }
          } else if (bIdx > activeBirdIdxRef.current) {
            // Waiting birds queue
            const offsetIdx = bIdx - activeBirdIdxRef.current;
            b.x = slingCenter.x - 45 - (offsetIdx * 24);
            b.y = 390;
          }
        }

        if (!b.isDead) {
          ctx.save();
          ctx.translate(b.x, b.y);
          
          // Rotate flying bird
          if (b.isLaunched) {
            const angle = Math.atan2(b.vy, b.vx);
            ctx.rotate(angle);
          }

          // Body circle
          ctx.beginPath();
          ctx.arc(0, 0, b.radius, 0, Math.PI * 2);
          ctx.fillStyle = b.color;
          ctx.fill();
          ctx.lineWidth = 1.5;
          ctx.strokeStyle = '#000000';
          ctx.stroke();

          // Angry eyebrows
          ctx.fillStyle = '#000000';
          ctx.font = 'bold 10px sans-serif';
          ctx.fillText('>', -6, -4);

          // Orange beak
          ctx.fillStyle = '#f97316';
          ctx.beginPath();
          ctx.moveTo(b.radius - 3, -4);
          ctx.lineTo(b.radius + 6, 0);
          ctx.lineTo(b.radius - 3, 4);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();

          // Render active item skin emoji representation on top of bird
          if (user.currentSkin !== 'classic') {
            ctx.font = '15px sans-serif';
            ctx.fillText(user.avatar, -8, -10);
          }

          ctx.restore();
        }
      });

      // Draw Blocks
      blocksRef.current.forEach(block => {
        if (block.hp > 0) {
          ctx.save();
          ctx.translate(block.x, block.y);
          ctx.rotate(block.angle);

          // Wood, Ice or Stone colors
          let blockColor = '#b45309'; // wood
          let strokeColor = '#78350f';
          if (block.type === 'ice') {
            blockColor = 'rgba(147, 197, 253, 0.7)';
            strokeColor = '#60a5fa';
          } else if (block.type === 'stone') {
            blockColor = '#4b5563';
            strokeColor = '#1f2937';
          }

          ctx.fillStyle = blockColor;
          ctx.fillRect(-block.width / 2, -block.height / 2, block.width, block.height);
          ctx.lineWidth = 2;
          ctx.strokeStyle = strokeColor;
          ctx.strokeRect(-block.width / 2, -block.height / 2, block.width, block.height);

          // HP indicators (Cracks visual represent)
          const hpRatio = block.hp / block.maxHp;
          if (hpRatio < 0.65) {
            ctx.strokeStyle = 'rgba(0, 0, 0, 0.45)';
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(-block.width / 4, -block.height / 4);
            ctx.lineTo(block.width / 5, block.height / 6);
            ctx.moveTo(-block.width / 6, block.height / 4);
            ctx.lineTo(block.width / 3, -block.height / 5);
            ctx.stroke();
          }

          ctx.restore();
        }
      });

      // Draw Target Squirrels
      targetsRef.current.forEach(target => {
        if (!target.isDead) {
          ctx.save();
          ctx.translate(target.x, target.y);

          // Outer body
          ctx.beginPath();
          ctx.arc(0, 0, target.radius, 0, Math.PI * 2);
          ctx.fillStyle = '#a8a29e'; // squirrel grey
          ctx.fill();
          ctx.lineWidth = 1.5;
          ctx.strokeStyle = '#44403c';
          ctx.stroke();

          // Tail
          ctx.beginPath();
          ctx.arc(-target.radius + 2, -4, 7, 0, Math.PI * 2);
          ctx.fillStyle = '#78716c';
          ctx.fill();

          // Cute evil eyes
          ctx.fillStyle = '#000000';
          ctx.beginPath();
          ctx.arc(4, -3, 2, 0, Math.PI * 2);
          ctx.fill();
          // angry band
          ctx.strokeStyle = '#ef4444';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(1, -6);
          ctx.lineTo(7, -4);
          ctx.stroke();

          ctx.restore();
        }
      });

      // Draw Summit peak Cuckoo celebrating waiting
      const cheerPos = highFivePosRef.current;
      ctx.font = '36px sans-serif';
      ctx.fillText('🏆👑', cheerPos.x - 20, cheerPos.y - 40);
      ctx.font = '32px sans-serif';
      ctx.fillText('🥳', cheerPos.x - 8, cheerPos.y);

      // Draw particles (Dust, fire, confetti)
      particlesRef.current.forEach(p => {
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      // HUD altitude progress tracker line
      const currentProgressY = activeBird ? Math.min(400, activeBird.y) : 400;
      const heightPercent = Math.max(0, Math.min(100, Math.round(((400 - currentProgressY) / 400) * 100)));

      // Request next frame recursively if not paused
      if (gameState !== 'paused') {
        requestRef.current = requestAnimationFrame(gameLoop);
      }
    };

    const triggerWin = () => {
      if (winTriggeredRef.current) return;
      winTriggeredRef.current = true;

      setGameState('celebrating');
      sfx.playVictory();
      
      // Spawn intense fireworks and confetti
      for (let i = 0; i < 90; i++) {
        // Confetti falling from top
        particlesRef.current.push({
          x: Math.random() * 800,
          y: 0,
          vx: (Math.random() - 0.5) * 4,
          vy: Math.random() * 4 + 2,
          color: ['#3b82f6', '#ef4444', '#facc15', '#10b981', '#ec4899'][Math.floor(Math.random() * 5)],
          size: Math.random() * 6 + 3,
          alpha: 1.0,
          decay: 0.005
        });

        // Summit fireworks
        particlesRef.current.push({
          x: highFivePosRef.current.x + (Math.random() - 0.5) * 100,
          y: highFivePosRef.current.y + (Math.random() - 0.5) * 100,
          vx: (Math.random() - 0.5) * 9,
          vy: (Math.random() - 0.5) * 9 - 2,
          color: ['#fbbf24', '#f43f5e', '#60a5fa', '#34d399', '#c084fc'][Math.floor(Math.random() * 5)],
          size: Math.random() * 5 + 2.5,
          alpha: 1.0,
          decay: 0.015
        });
      }

      // Record victory in user profile and levels
      // Compute score stars
      const starRating = scoreRef.current > currentLevel.targetScore * 1.5 ? 3 : scoreRef.current > currentLevel.targetScore ? 2 : 1;
      gameStore.updateScoreAndCoins(scoreRef.current, coinsCollectedRef.current + 100, currentLevel.id, starRating);
      onUpdateUser(gameStore.getUserProfile());
    };

    // Begin looping
    if (gameState !== 'paused') {
      requestRef.current = requestAnimationFrame(gameLoop);
    }

    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [gameState, currentLevelIdx]);

  const handleLevelSelect = (idx: number) => {
    if (!levels[idx].unlocked) return;
    setCurrentLevelIdx(idx);
  };

  return (
    <div className="min-h-screen bg-[#87CEEB] dark:bg-slate-950 text-slate-800 dark:text-slate-200 font-sans py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-6">
        
        {/* Guest Play Banner */}
        {!gameStore.getLoggedInUser() && (
          <div className="bg-amber-500 text-slate-950 px-6 py-4 rounded-3xl flex flex-wrap items-center justify-between gap-3 shadow-lg font-display font-black text-xs uppercase tracking-wider animate-pulse">
            <span>⚠️ Playing in Guest Trial Mode. Sign in or Sign up to record your scores and unlock skins!</span>
            <button
              id="guest-play-login-btn"
              onClick={() => setActiveTab('login')}
              className="px-4 py-2 bg-slate-950 text-white rounded-xl hover:bg-slate-800 transition-colors cursor-pointer"
            >
              Sign In / Sign Up
            </button>
          </div>
        )}
        
        {/* Level selection and HUD bar */}
        <div className="bg-white/30 dark:bg-slate-900/60 glass dark:glass-dark border border-white/50 dark:border-slate-800/80 p-5 rounded-3xl flex flex-wrap justify-between items-center gap-4 shadow-xl">
          
          {/* Level slider */}
          <div className="flex items-center space-x-2">
            <button
              onClick={() => handleLevelSelect(Math.max(0, currentLevelIdx - 1))}
              disabled={currentLevelIdx === 0}
              className="p-2.5 rounded-xl bg-white/60 dark:bg-slate-800 hover:bg-white/80 dark:hover:bg-slate-700 disabled:opacity-30 border border-white/50 dark:border-slate-750 cursor-pointer shadow-sm transition-colors"
            >
              <ChevronLeft className="w-5 h-5 text-orange-600 dark:text-amber-500" />
            </button>
            <div className="text-center min-w-[150px]">
              <span className="text-xs text-orange-600 dark:text-amber-400 font-black uppercase tracking-wider block font-display">Mountain Trail</span>
              <span className="font-black text-slate-900 dark:text-white uppercase tracking-tight text-sm font-display">{currentLevel?.name || 'Loading...'}</span>
            </div>
            <button
              onClick={() => handleLevelSelect(Math.min(levels.length - 1, currentLevelIdx + 1))}
              disabled={currentLevelIdx === levels.length - 1 || !levels[currentLevelIdx + 1]?.unlocked}
              className="p-2.5 rounded-xl bg-white/60 dark:bg-slate-800 hover:bg-white/80 dark:hover:bg-slate-700 disabled:opacity-30 border border-white/50 dark:border-slate-750 cursor-pointer shadow-sm transition-colors"
            >
              <ChevronRight className="w-5 h-5 text-orange-600 dark:text-amber-500" />
            </button>
          </div>

          {/* Quick HUD Score metrics */}
          <div className="flex items-center gap-6 font-mono text-sm">
            <div className="text-center">
              <span className="text-slate-800 dark:text-slate-400 text-[10px] uppercase font-black tracking-wider font-sans">Current Score</span>
              <p className="text-xl font-black text-slate-900 dark:text-white">{score}</p>
            </div>
            <div className="text-center">
              <span className="text-slate-800 dark:text-slate-400 text-[10px] uppercase font-black tracking-wider font-sans">Level Target</span>
              <p className="text-xl font-black text-orange-600 dark:text-amber-400">{currentLevel?.targetScore || 0}</p>
            </div>
            <div className="text-center">
              <span className="text-slate-800 dark:text-slate-400 text-[10px] uppercase font-black tracking-wider font-sans">Coins collected</span>
              <p className="text-xl font-black text-orange-500 dark:text-yellow-400">+{coinsCollected}</p>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSoundEnabled(!soundEnabled)}
              className="p-3 rounded-xl bg-white/60 dark:bg-slate-800 hover:bg-white/80 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-300 border border-white/50 dark:border-slate-750 transition-colors shadow-sm cursor-pointer"
              title="Toggle Sound"
            >
              {soundEnabled ? <Volume2 className="w-5 h-5 text-orange-600 dark:text-amber-500" /> : <VolumeX className="w-5 h-5 text-slate-500" />}
            </button>
            <button
              id="game-restart-btn"
              onClick={initLevel}
              className="px-5 py-3 bg-[#334155] hover:bg-[#475569] text-white border-2 border-[#1e293b] btn-tactile-slate font-black uppercase text-xs rounded-xl flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <RotateCcw className="w-4 h-4 text-orange-400" />
              Reset Trail
            </button>
          </div>
        </div>

        {/* Info panel on active bird class powers */}
        <div className="bg-white/20 dark:bg-amber-500/10 border border-white/40 dark:border-amber-500/20 px-4 py-3 rounded-2xl flex flex-wrap gap-4 items-center justify-between text-xs text-slate-800 dark:text-amber-200 shadow-sm font-display font-bold">
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-orange-600 dark:text-amber-400" />
            <span className="font-black uppercase tracking-wider">Active Cuckoo Powers:</span>
            <span>Tap/click flying bird mid-air to trigger!</span>
          </div>
          <div className="flex gap-2 text-[10px] font-black uppercase">
            <span className="px-2 py-0.5 rounded bg-red-500/15 border border-red-500/20 text-red-700 dark:text-red-300">🐦 Red Boost</span>
            <span className="px-2 py-0.5 rounded bg-yellow-500/15 border border-yellow-500/20 text-yellow-700 dark:text-yellow-300">💛 Yellow Speed</span>
            <span className="px-2 py-0.5 rounded bg-blue-500/15 border border-blue-500/20 text-blue-700 dark:text-blue-300">💙 Blue Split</span>
            <span className="px-2 py-0.5 rounded bg-slate-500/15 border border-slate-500/20 text-slate-800 dark:text-slate-300">💣 Black Explode</span>
          </div>
        </div>

        {/* Physics Canvas game area */}
        <div className="relative aspect-[16/9] w-full bg-slate-900 border-4 border-white/40 dark:border-slate-800 rounded-3xl overflow-hidden shadow-2xl flex items-center justify-center">
          <canvas
            id="game-physics-canvas"
            ref={canvasRef}
            width={800}
            height={450}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleMouseUp}
            onClick={handleCanvasClickPower}
            className="w-full h-full cursor-crosshair block"
          />

          {/* Victory Overlay Screen */}
          {gameState === 'celebrating' && (
            <div className="absolute inset-0 bg-white/90 dark:bg-slate-950/80 backdrop-blur-md flex flex-col items-center justify-center space-y-6 text-center p-6 animate-fade-in z-30">
              <span className="text-7xl animate-bounce">🤪🖐️🎉</span>
              <div className="space-y-1.5">
                <h1 className="text-4xl font-black text-slate-900 dark:text-white uppercase tracking-wider font-display">
                  Summit Complete!
                </h1>
                <p className="text-emerald-700 dark:text-emerald-400 font-black text-lg flex items-center justify-center gap-1 font-display uppercase tracking-wide">
                  <CheckCircle className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                  Earned the Ultimate High Five!
                </p>
                <p className="text-slate-700 dark:text-slate-400 text-sm max-w-sm mx-auto font-medium">
                  Excellent slingshot aim, Slinger! You smashed the obstacles and protected the sacred eggs!
                </p>
              </div>

              {/* Guest Warning */}
              {!gameStore.getLoggedInUser() && (
                <div className="bg-amber-500/10 border border-amber-500/25 px-5 py-3 rounded-2xl max-w-sm text-xs font-bold text-amber-800 dark:text-amber-400">
                  ⚠️ Playing as Guest.{' '}
                  <button
                    onClick={() => setActiveTab('login')}
                    className="underline font-black text-amber-600 dark:text-amber-400 hover:text-amber-700 dark:hover:text-amber-300 cursor-pointer"
                  >
                    Login or Register
                  </button>{' '}
                  to save your final points and unlock next trials permanently!
                </div>
              )}

              {/* Victory Stats */}
              <div className="grid grid-cols-2 gap-4 bg-white/40 dark:bg-slate-900/60 p-4 rounded-2xl border border-white/50 dark:border-slate-800 min-w-[280px] shadow-inner">
                <div>
                  <span className="text-slate-800 dark:text-slate-500 text-xs font-black uppercase tracking-wider font-display">Total Points</span>
                  <span className="text-2xl font-black text-slate-900 dark:text-white">{score}</span>
                </div>
                <div>
                  <span className="text-slate-800 dark:text-slate-500 text-xs font-black uppercase tracking-wider font-display">Coins Earned</span>
                  <span className="text-2xl font-black text-orange-600 dark:text-yellow-400">+{coinsCollected + 100}</span>
                </div>
              </div>

              <div className="flex gap-4">
                <button
                  id="victory-next-btn"
                  onClick={() => {
                    if (currentLevelIdx < levels.length - 1) {
                      setCurrentLevelIdx(prev => prev + 1);
                    } else {
                      setActiveTab('dashboard');
                    }
                  }}
                  className="px-6 py-3.5 btn-tactile-orange text-white font-black uppercase rounded-xl cursor-pointer"
                >
                  {currentLevelIdx < levels.length - 1 ? 'Next Mountain Trail' : 'Back to Dashboard'}
                </button>
                <button
                  id="victory-retry-btn"
                  onClick={initLevel}
                  className="px-5 py-3.5 bg-[#334155] hover:bg-[#475569] border-2 border-[#1e293b] btn-tactile-slate text-white font-black uppercase rounded-xl transition-all cursor-pointer"
                >
                  Play Trail Again
                </button>
              </div>
            </div>
          )}

          {/* Defeated Failure Overlay */}
          {gameState === 'failed' && (
            <div className="absolute inset-0 bg-white/95 dark:bg-slate-950/85 backdrop-blur flex flex-col items-center justify-center space-y-5 text-center p-6 animate-fade-in z-30">
              <span className="text-7xl">🤕🌪️</span>
              <div className="space-y-1.5">
                <h1 className="text-3xl font-black text-red-600 dark:text-red-500 uppercase tracking-wider font-display">
                  Trail Failed!
                </h1>
                <p className="text-slate-700 dark:text-slate-300 text-sm max-w-sm font-medium">
                  You ran out of Cuckoo launchers! The squirrels stole the eggs this time. Calibrate your slingshot and try again!
                </p>
              </div>

              {/* Guest Warning */}
              {!gameStore.getLoggedInUser() && (
                <div className="bg-amber-500/10 border border-amber-500/25 px-5 py-3 rounded-2xl max-w-sm text-xs font-bold text-amber-800 dark:text-amber-400">
                  ⚠️ Playing as Guest.{' '}
                  <button
                    onClick={() => setActiveTab('login')}
                    className="underline font-black text-amber-600 dark:text-amber-400 hover:text-amber-700 dark:hover:text-amber-300 cursor-pointer"
                  >
                    Login or Register
                  </button>{' '}
                  to save your efforts and play other challenging trails!
                </div>
              )}

              <div className="flex gap-4">
                <button
                  id="fail-retry-btn"
                  onClick={initLevel}
                  className="px-6 py-3.5 btn-tactile-orange text-white font-black uppercase rounded-xl cursor-pointer"
                >
                  Retry Trail
                </button>
                <button
                  id="fail-dashboard-btn"
                  onClick={() => setActiveTab('dashboard')}
                  className="px-5 py-3.5 bg-[#334155] hover:bg-[#475569] border-2 border-[#1e293b] btn-tactile-slate text-white font-black uppercase rounded-xl transition-all cursor-pointer"
                >
                  Main Menu
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
