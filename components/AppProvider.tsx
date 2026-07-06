"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode
} from "react";
import { allLessons } from "@/content/units";
import { getTodayKey } from "@/lib/checkin";
import {
  getBadgesForCompletedLessons,
  getLessonById,
  getNewUnitBadgeCount,
  getNextLesson
} from "@/lib/progress";
import { defaultUserState, readStoredState, writeStoredState } from "@/lib/storage";
import type { CheckInStatus, LessonAnswerValue, OnboardingInput, UserState } from "@/types/app-state";

type AppContextValue = {
  state: UserState;
  isReady: boolean;
  completeOnboarding: (input: OnboardingInput) => void;
  submitCheckIn: (status: CheckInStatus) => void;
  completeLesson: (lessonId: string) => void;
  saveLessonAnswer: (lessonId: string, value: LessonAnswerValue) => void;
  saveReflection: (lessonId: string, value: string) => void;
  updateTriggers: (triggers: string[]) => void;
  updateSosReason: (reason: string) => void;
};

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<UserState>(defaultUserState);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    setState(readStoredState());
    setIsReady(true);
  }, []);

  useEffect(() => {
    if (isReady) {
      writeStoredState(state);
    }
  }, [isReady, state]);

  const completeOnboarding = useCallback((input: OnboardingInput) => {
    setState((current) => ({
      ...current,
      onboardingCompleted: true,
      weeklyBetAmount: input.weeklyBetAmount,
      triggers: input.triggers,
      currentLessonId: current.currentLessonId || allLessons[0]?.id || ""
    }));
  }, []);

  const submitCheckIn = useCallback((status: CheckInStatus) => {
    setState((current) => {
      const today = getTodayKey();
      if (current.checkInsByDate[today]) {
        return current;
      }

      if (status === "freeze") {
        if (current.streakFreezesAvailable <= 0) {
          return current;
        }

        return {
          ...current,
          streakFreezesAvailable: current.streakFreezesAvailable - 1,
          checkInsByDate: {
            ...current.checkInsByDate,
            [today]: "freeze"
          }
        };
      }

      if (status === "bet") {
        return {
          ...current,
          currentStreak: 0,
          checkInsByDate: {
            ...current.checkInsByDate,
            [today]: "bet"
          }
        };
      }

      const dailyAmount = current.weeklyBetAmount / 7;

      return {
        ...current,
        currentStreak: current.currentStreak + 1,
        cleanDaysTotal: current.cleanDaysTotal + 1,
        moneyNotBet: current.moneyNotBet + dailyAmount,
        checkInsByDate: {
          ...current.checkInsByDate,
          [today]: "clean"
        }
      };
    });
  }, []);

  const completeLesson = useCallback((lessonId: string) => {
    setState((current) => {
      if (current.completedLessons.includes(lessonId) || !getLessonById(lessonId)) {
        return current;
      }

      const completedLessons = [...current.completedLessons, lessonId];
      const earnedBadges = getBadgesForCompletedLessons(completedLessons);
      const newUnitBadgeCount = getNewUnitBadgeCount(current.earnedBadges, earnedBadges);
      const nextLesson = getNextLesson({ ...current, completedLessons });

      return {
        ...current,
        completedLessons,
        currentLessonId: nextLesson?.id ?? lessonId,
        xp: current.xp + 10,
        earnedBadges,
        streakFreezesAvailable: current.streakFreezesAvailable + newUnitBadgeCount
      };
    });
  }, []);

  const saveLessonAnswer = useCallback((lessonId: string, value: LessonAnswerValue) => {
    setState((current) => ({
      ...current,
      lessonAnswers: {
        ...current.lessonAnswers,
        [lessonId]: value
      }
    }));
  }, []);

  const saveReflection = useCallback((lessonId: string, value: string) => {
    setState((current) => ({
      ...current,
      reflections: {
        ...current.reflections,
        [lessonId]: value
      },
      lessonAnswers: {
        ...current.lessonAnswers,
        [lessonId]: value
      }
    }));
  }, []);

  const updateTriggers = useCallback((triggers: string[]) => {
    setState((current) => ({
      ...current,
      triggers
    }));
  }, []);

  const updateSosReason = useCallback((reason: string) => {
    setState((current) => ({
      ...current,
      sosReason: reason
    }));
  }, []);

  const value = useMemo(
    () => ({
      state,
      isReady,
      completeOnboarding,
      submitCheckIn,
      completeLesson,
      saveLessonAnswer,
      saveReflection,
      updateTriggers,
      updateSosReason
    }),
    [
      state,
      isReady,
      completeOnboarding,
      submitCheckIn,
      completeLesson,
      saveLessonAnswer,
      saveReflection,
      updateTriggers,
      updateSosReason
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp deve ser usado dentro de AppProvider.");
  }

  return context;
}
