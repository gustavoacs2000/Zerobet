import { allLessons } from "@/content/units";
import type { UserState } from "@/types/app-state";

export const STORAGE_KEY = "zerobet-state-v1";

export const defaultUserState: UserState = {
  onboardingCompleted: false,
  weeklyBetAmount: 0,
  triggers: [],
  checkInsByDate: {},
  currentStreak: 0,
  cleanDaysTotal: 0,
  moneyNotBet: 0,
  streakFreezesAvailable: 0,
  completedLessons: [],
  currentLessonId: allLessons[0]?.id ?? "",
  xp: 0,
  earnedBadges: [],
  lessonAnswers: {},
  reflections: {},
  sosReason: ""
};

export function readStoredState() {
  if (typeof window === "undefined") {
    return defaultUserState;
  }

  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return defaultUserState;
  }

  try {
    const parsed = JSON.parse(raw) as Partial<UserState>;
    return {
      ...defaultUserState,
      ...parsed,
      triggers: parsed.triggers ?? [],
      checkInsByDate: parsed.checkInsByDate ?? {},
      completedLessons: parsed.completedLessons ?? [],
      earnedBadges: parsed.earnedBadges ?? [],
      lessonAnswers: parsed.lessonAnswers ?? {},
      reflections: parsed.reflections ?? {}
    };
  } catch {
    return defaultUserState;
  }
}

export function writeStoredState(state: UserState) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}
