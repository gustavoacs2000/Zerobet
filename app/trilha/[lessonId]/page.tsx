"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect } from "react";
import { AppShell } from "@/components/AppShell";
import { useApp } from "@/components/AppProvider";
import { LessonInteraction } from "@/components/LessonInteraction";
import { LoadingState } from "@/components/LoadingState";
import { getLessonById, getUnitForLesson, isLessonUnlocked } from "@/lib/progress";

export default function LessonPage() {
  const params = useParams<{ lessonId: string }>();
  const router = useRouter();
  const { state, isReady } = useApp();
  const lesson = getLessonById(params.lessonId);
  const unit = lesson ? getUnitForLesson(lesson.id) : undefined;

  useEffect(() => {
    if (isReady && !state.onboardingCompleted) {
      router.replace("/onboarding");
    }
  }, [isReady, router, state.onboardingCompleted]);

  if (!isReady || !state.onboardingCompleted) {
    return <LoadingState />;
  }

  if (!lesson) {
    return (
      <AppShell title="Lição não encontrada">
        <Link href="/trilha" className="rounded-md bg-calm px-4 py-3 text-sm font-bold text-white">
          Voltar para trilha
        </Link>
      </AppShell>
    );
  }

  const unlocked = isLessonUnlocked(state, lesson);

  if (!unlocked) {
    return (
      <AppShell title="Lição bloqueada" subtitle="Conclua as lições anteriores para abrir esta etapa.">
        <Link href="/trilha" className="rounded-md bg-calm px-4 py-3 text-sm font-bold text-white">
          Ver trilha
        </Link>
      </AppShell>
    );
  }

  return (
    <AppShell title={`${lesson.number} ${lesson.title}`} subtitle={unit ? `${unit.title} · ${lesson.objective}` : lesson.objective}>
      <article className="rounded-lg border border-line bg-white p-5 shadow-soft">
        <p className="text-sm font-bold uppercase tracking-wide text-calm">{lesson.reviewMarker}</p>
        <h2 className="mt-3 text-2xl font-bold leading-tight text-ink">{lesson.screenTitle}</h2>
        <div className="mt-4 grid gap-3 text-sm leading-7 text-muted">
          {lesson.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <div className="mt-5 rounded-md bg-paper p-4 text-sm leading-6 text-muted">
          <strong className="text-ink">Conteúdo-chave:</strong> {lesson.keyContent}
        </div>
      </article>

      <LessonInteraction lesson={lesson} />
    </AppShell>
  );
}
