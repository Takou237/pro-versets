import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { TRIBES } from '../data/tribes';

const STORAGE_KEY = '@pro_versets_state_v1';

export type GameType = 'Mots & référence' | 'Dictée vocale';
export type Difficulty = 'Facile' | 'Moyen' | 'Maîtrise' | 'Pro';
export type GameFormat = 'Classique' | 'Contre-la-montre';
export type StudioTheme = 'Studio actuel' | 'Grande Salle' | 'Bibliothèque';

export interface Engagement {
  id: string;
  targetCount: number;
  deadlineDays: number;
  title: string;
  createdAt: string;
  verseIds: string[];
}

export interface GameSettings {
  gameType: GameType;
  difficulty: Difficulty;
  format: GameFormat;
  soloLength: 5 | 8 | 10;
  twoPlayerRounds: 1 | 2 | 3;
  studio: StudioTheme;
  sounds: boolean;
  reducedMotion: boolean;
  jingles: boolean;
  voiceCommentator: boolean;
  autoReadCorrection: boolean;
  readQuestionsAloud: boolean;
  onScreenHints: boolean;
  chronoMode: 'Par partie' | 'Par question';
}

export interface AppState {
  displayName: string;
  memberSince: string;
  lastActivity: string | null;
  stars: number;
  evaluationsCount: number;
  sessionsCount: number;
  activeMinutes: number;
  masteredIds: string[];
  reinforceIds: string[];
  trainingIds: string[];
  readChapters: string[]; // e.g. 'gen-1'
  engagements: Engagement[];
  habitAnswers: Record<number, string>;
  hideProgressionHelp: boolean;
  settings: GameSettings;
}

const DEFAULT_STATE: AppState = {
  displayName: 'Invité',
  memberSince: new Date().toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }),
  lastActivity: null,
  stars: 0,
  evaluationsCount: 0,
  sessionsCount: 0,
  activeMinutes: 0,
  masteredIds: [],
  reinforceIds: [],
  trainingIds: [],
  readChapters: [],
  engagements: [],
  habitAnswers: {},
  hideProgressionHelp: false,
  settings: {
    gameType: 'Mots & référence',
    difficulty: 'Facile',
    format: 'Classique',
    soloLength: 5,
    twoPlayerRounds: 1,
    studio: 'Studio actuel',
    sounds: true,
    reducedMotion: false,
    jingles: true,
    voiceCommentator: false,
    autoReadCorrection: false,
    readQuestionsAloud: false,
    onScreenHints: true,
    chronoMode: 'Par partie',
  },
};

interface AppContextValue {
  state: AppState;
  loaded: boolean;
  currentTribe: (typeof TRIBES)[number];
  nextTribe: (typeof TRIBES)[number] | null;
  setDisplayName: (name: string) => void;
  updateSettings: (patch: Partial<GameSettings>) => void;
  recordVersePractice: (verseId: string, mastered: boolean, earnedStars?: number) => void;
  recordDefiResult: (correctCount: number, totalCount: number, durationMin?: number) => void;
  toggleChapterRead: (chapterKey: string) => void;
  createEngagement: (targetCount: number, deadlineDays: number, title: string) => void;
  setHabitAnswer: (index: number, answer: string) => void;
  dismissProgressionHelp: () => void;
  resetAllData: () => Promise<void>;
}

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AppState>(DEFAULT_STATE);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as Partial<AppState>;
          setState({
            ...DEFAULT_STATE,
            ...parsed,
            settings: { ...DEFAULT_STATE.settings, ...(parsed.settings || {}) },
          });
        }
      } catch {
        // Fallback to default state
      } finally {
        setLoaded(true);
      }
    })();
  }, []);

  const persist = (updater: (prev: AppState) => AppState) => {
    setState((prev) => {
      const next = updater(prev);
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next)).catch(() => {});
      return next;
    });
  };

  const currentTribeIndex = Math.min(
    TRIBES.length - 1,
    Math.floor(state.stars / 12)
  );
  const currentTribe = TRIBES[currentTribeIndex];
  const nextTribe = currentTribeIndex < TRIBES.length - 1 ? TRIBES[currentTribeIndex + 1] : null;

  const setDisplayName = (name: string) => {
    const trimmed = name.trim() || 'Invité';
    persist((prev) => ({ ...prev, displayName: trimmed }));
  };

  const updateSettings = (patch: Partial<GameSettings>) => {
    persist((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...patch },
    }));
  };

  const recordVersePractice = (verseId: string, mastered: boolean, earnedStars = 2) => {
    const nowLabel = new Date().toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    });
    persist((prev) => {
      const masteredSet = new Set(prev.masteredIds);
      const reinforceSet = new Set(prev.reinforceIds);
      const trainingSet = new Set(prev.trainingIds);
      trainingSet.add(verseId);
      if (mastered) {
        masteredSet.add(verseId);
        reinforceSet.delete(verseId);
      } else {
        reinforceSet.add(verseId);
      }
      return {
        ...prev,
        lastActivity: nowLabel,
        evaluationsCount: prev.evaluationsCount + 1,
        sessionsCount: prev.sessionsCount + 1,
        activeMinutes: prev.activeMinutes + 2,
        stars: prev.stars + (mastered ? earnedStars : 1),
        masteredIds: Array.from(masteredSet),
        reinforceIds: Array.from(reinforceSet),
        trainingIds: Array.from(trainingSet),
      };
    });
  };

  const recordDefiResult = (correctCount: number, totalCount: number, durationMin = 2) => {
    const nowLabel = new Date().toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    });
    persist((prev) => ({
      ...prev,
      lastActivity: nowLabel,
      evaluationsCount: prev.evaluationsCount + totalCount,
      sessionsCount: prev.sessionsCount + 1,
      activeMinutes: prev.activeMinutes + durationMin,
      stars: prev.stars + correctCount,
    }));
  };

  const toggleChapterRead = (chapterKey: string) => {
    const nowLabel = new Date().toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    });
    persist((prev) => {
      const exists = prev.readChapters.includes(chapterKey);
      const readChapters = exists
        ? prev.readChapters.filter((k) => k !== chapterKey)
        : [...prev.readChapters, chapterKey];
      return {
        ...prev,
        lastActivity: nowLabel,
        readChapters,
        activeMinutes: exists ? prev.activeMinutes : prev.activeMinutes + 3,
      };
    });
  };

  const createEngagement = (targetCount: number, deadlineDays: number, title: string) => {
    persist((prev) => ({
      ...prev,
      engagements: [
        {
          id: `ENG-${Date.now()}`,
          targetCount,
          deadlineDays,
          title,
          createdAt: new Date().toLocaleDateString('fr-FR'),
          verseIds: [],
        },
        ...prev.engagements,
      ],
    }));
  };

  const setHabitAnswer = (index: number, answer: string) => {
    persist((prev) => ({
      ...prev,
      habitAnswers: { ...prev.habitAnswers, [index]: answer },
    }));
  };

  const dismissProgressionHelp = () => {
    persist((prev) => ({ ...prev, hideProgressionHelp: true }));
  };

  const resetAllData = async () => {
    await AsyncStorage.removeItem(STORAGE_KEY);
    setState(DEFAULT_STATE);
  };

  return (
    <AppContext.Provider
      value={{
        state,
        loaded,
        currentTribe,
        nextTribe,
        setDisplayName,
        updateSettings,
        recordVersePractice,
        recordDefiResult,
        toggleChapterRead,
        createEngagement,
        setHabitAnswer,
        dismissProgressionHelp,
        resetAllData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
}
