export type CheckInStatus = "clean" | "bet" | "freeze";

export type LessonAnswerValue =
  | string
  | number
  | boolean
  | null
  | string[]
  | Record<string, string | number | boolean | string[] | null>;

export type UserState = {
  onboardingCompleted: boolean;
  weeklyBetAmount: number;
  triggers: string[];
  checkInsByDate: Record<string, CheckInStatus>;
  currentStreak: number;
  cleanDaysTotal: number;
  moneyNotBet: number;
  streakFreezesAvailable: number;
  completedLessons: string[];
  currentLessonId: string;
  xp: number;
  earnedBadges: string[];
  lessonAnswers: Record<string, LessonAnswerValue>;
  reflections: Record<string, string>;
  sosReason: string;
};

export type OnboardingInput = {
  weeklyBetAmount: number;
  triggers: string[];
};
