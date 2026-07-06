import { allLessons, badges, units } from "@/content/units";
import type { Lesson, Unit } from "@/types/content";
import type { UserState } from "@/types/app-state";

export function getLessonById(lessonId: string) {
  return allLessons.find((lesson) => lesson.id === lessonId);
}

export function getUnitById(unitId: string) {
  return units.find((unit) => unit.id === unitId);
}

export function getUnitForLesson(lessonId: string) {
  const lesson = getLessonById(lessonId);
  return lesson ? getUnitById(lesson.unitId) : undefined;
}

export function isLessonCompleted(state: UserState, lessonId: string) {
  return state.completedLessons.includes(lessonId);
}

export function isUnitCompleted(state: UserState, unit: Unit) {
  return unit.lessons.every((lesson) => isLessonCompleted(state, lesson.id));
}

export function isUnitUnlocked(state: UserState, unit: Unit) {
  if (unit.number === 1) {
    return true;
  }

  const previous = units.find((candidate) => candidate.number === unit.number - 1);
  return previous ? isUnitCompleted(state, previous) : false;
}

export function isLessonUnlocked(state: UserState, lesson: Lesson) {
  if (isLessonCompleted(state, lesson.id)) {
    return true;
  }

  const lessonIndex = allLessons.findIndex((candidate) => candidate.id === lesson.id);
  if (lessonIndex <= 0) {
    return true;
  }

  const unit = getUnitById(lesson.unitId);
  const previousLesson = allLessons[lessonIndex - 1];

  return Boolean(unit && isUnitUnlocked(state, unit) && isLessonCompleted(state, previousLesson.id));
}

export function getNextLesson(state: UserState) {
  return allLessons.find((lesson) => !isLessonCompleted(state, lesson.id));
}

export function getLessonProgressPercent(state: UserState) {
  return Math.round((state.completedLessons.length / allLessons.length) * 100);
}

export function getUnitProgress(state: UserState, unit: Unit) {
  const completed = unit.lessons.filter((lesson) => isLessonCompleted(state, lesson.id)).length;
  return {
    completed,
    total: unit.lessons.length,
    percent: Math.round((completed / unit.lessons.length) * 100)
  };
}

export function getBadgesForCompletedLessons(completedLessons: string[]) {
  const completedSet = new Set(completedLessons);
  const earned: string[] = [];

  for (const unit of units) {
    if (unit.lessons.every((lesson) => completedSet.has(lesson.id))) {
      earned.push(unit.badgeId);
    }
  }

  if (allLessons.every((lesson) => completedSet.has(lesson.id))) {
    earned.push("complete");
  }

  return earned;
}

export function getBadgeById(badgeId: string) {
  return badges.find((badge) => badge.id === badgeId);
}

export function getNewUnitBadgeCount(before: string[], after: string[]) {
  const beforeSet = new Set(before);
  return after.filter((badgeId) => badgeId.startsWith("unit-") && !beforeSet.has(badgeId)).length;
}
