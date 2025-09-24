import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

export type Badge = {
  id: string;
  name: string;
  icon?: string;
  earnedAt: number;
};

export type HighScore = {
  score: number;
  meta?: Record<string, any>;
  timestamp: number;
};

export interface RewardsState {
  xp: number;
  level: number;
  badges: Badge[];
  highscores: Record<string, HighScore[]>; // by gameId
}

interface RewardsContextType extends RewardsState {
  addXP: (amount: number) => void;
  awardBadge: (badge: Omit<Badge, 'earnedAt'>) => void;
  recordHighScore: (gameId: string, score: number, meta?: Record<string, any>) => void;
  getLevelThreshold: (lvl: number) => number;
}

const defaultState: RewardsState = {
  xp: 0,
  level: 1,
  badges: [],
  highscores: {},
};

const STORAGE_KEY = 'rewards_state_v1';

const RewardsContext = createContext<RewardsContextType | undefined>(undefined);

function thresholds(level: number): number {
  // Simple increasing curve
  // L1->2: 100, 2->3: 150, 3->4: 200, ...
  if (level <= 1) return 0;
  let sum = 0;
  for (let l = 2; l <= level; l++) {
    sum += 50 + (l - 1) * 50; // 100, 150, 200, 250 ...
  }
  return sum;
}

export const RewardsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<RewardsState>(defaultState);

  // load
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as RewardsState;
        setState(parsed);
      }
    } catch {}
  }, []);

  // persist
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {}
  }, [state]);


  const addXP = useCallback((amount: number) => {
    setState(prev => {
      let xp = Math.max(0, prev.xp + Math.max(0, amount));
      let level = prev.level;
      // Level up while crossing thresholds
      while (xp >= thresholds(level + 1)) {
        level += 1;
      }
      return { ...prev, xp, level };
    });
  }, []);

  const awardBadge = useCallback((badge: Omit<Badge, 'earnedAt'>) => {
    setState(prev => {
      if (prev.badges.some(b => b.id === badge.id)) return prev; // no duplicates
      const newBadge: Badge = { ...badge, earnedAt: Date.now() };
      return { ...prev, badges: [...prev.badges, newBadge] };
    });
  }, []);

  const recordHighScore = useCallback((gameId: string, score: number, meta?: Record<string, any>) => {
    setState(prev => {
      const list = prev.highscores[gameId] ? [...prev.highscores[gameId]] : [];
      list.push({ score, meta, timestamp: Date.now() });
      // Keep top 10 by score desc
      list.sort((a, b) => b.score - a.score);
      const trimmed = list.slice(0, 10);
      return { ...prev, highscores: { ...prev.highscores, [gameId]: trimmed } };
    });
  }, []);

  const getLevelThreshold = useCallback((lvl: number) => thresholds(lvl), []);

  const value: RewardsContextType = {
    ...state,
    addXP,
    awardBadge,
    recordHighScore,
    getLevelThreshold,
  };

  return <RewardsContext.Provider value={value}>{children}</RewardsContext.Provider>;
};

export const useRewards = (): RewardsContextType => {
  const ctx = useContext(RewardsContext);
  if (!ctx) throw new Error('useRewards must be used within RewardsProvider');
  return ctx;
};
