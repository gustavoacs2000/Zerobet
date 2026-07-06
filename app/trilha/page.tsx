"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { AppShell } from "@/components/AppShell";
import { useApp } from "@/components/AppProvider";
import { LoadingState } from "@/components/LoadingState";
import { units } from "@/content/units";
import { getUnitProgress, isLessonCompleted, isLessonUnlocked, isUnitUnlocked } from "@/lib/progress";

export default function TrailPage() {
  const router = useRouter();
  const { state, isReady } = useApp();

  useEffect(() => {
    if (isReady && !state.onboardingCompleted) {
      router.replace("/onboarding");
    }
  }, [isReady, router, state.onboardingCompleted]);

  if (!isReady || !state.onboardingCompleted) {
    return <LoadingState />;
  }

  return (
    <AppShell title="Trilha" subtitle="20 micro-lições em ordem. A trilha continua mesmo que a streak recomece.">
      <div className="grid gap-5">
        {units.map((unit) => {
          const progress = getUnitProgress(state, unit);
          const unlocked = isUnitUnlocked(state, unit);
          return (
            <section key={unit.id} className="rounded-lg border border-line bg-white p-5 shadow-soft">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="text-sm font-bold uppercase tracking-wide text-calm">Unidade {unit.number}</p>
                  <h2 className="mt-1 text-xl font-bold text-ink">{unit.title}</h2>
                  <p className="mt-2 text-sm leading-6 text-muted">{unit.objective}</p>
                </div>
                <span
                  className={`w-fit rounded-full px-3 py-1 text-xs font-bold ${
                    unlocked ? "bg-calm-soft text-calm" : "bg-paper text-muted"
                  }`}
                >
                  {progress.completed}/{progress.total}
                </span>
              </div>
              <div className="mt-4 h-2 overflow-hidden rounded-full bg-paper">
                <div className="h-full bg-calm" style={{ width: `${progress.percent}%` }} />
              </div>

              <div className="mt-4 grid gap-2">
                {unit.lessons.map((lesson) => {
                  const completed = isLessonCompleted(state, lesson.id);
                  const lessonUnlocked = isLessonUnlocked(state, lesson);
                  return (
                    <Link
                      key={lesson.id}
                      href={lessonUnlocked ? `/trilha/${lesson.id}` : "#"}
                      aria-disabled={!lessonUnlocked}
                      className={`rounded-md border px-4 py-3 transition ${
                        completed
                          ? "border-calm bg-calm-soft"
                          : lessonUnlocked
                            ? "border-line bg-paper hover:border-calm"
                            : "border-line bg-white opacity-55"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div>
                          <p className="text-sm font-bold text-ink">
                            {lesson.number} {lesson.title}
                          </p>
                          <p className="mt-1 text-xs leading-5 text-muted">{lesson.objective}</p>
                        </div>
                        <span className="shrink-0 text-xs font-bold text-calm">
                          {completed ? "Concluída" : lessonUnlocked ? "Abrir" : "Bloqueada"}
                        </span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </AppShell>
  );
}
