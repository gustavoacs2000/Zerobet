"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { AppShell } from "@/components/AppShell";
import { useApp } from "@/components/AppProvider";
import { LoadingState } from "@/components/LoadingState";
import { StatCard } from "@/components/StatCard";
import { allLessons, badges, units, XP_PER_LESSON } from "@/content/units";
import { formatCurrency } from "@/lib/calculations";
import { getBadgeById, getLessonProgressPercent, getUnitProgress } from "@/lib/progress";

export default function ProgressPage() {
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

  const progressPercent = getLessonProgressPercent(state);
  const complete = state.completedLessons.length === allLessons.length;

  return (
    <AppShell
      title="Progresso"
      subtitle="Seu aprendizado, seus contadores e seus marcos ficam separados de qualquer recaída."
    >
      {complete && (
        <section className="mb-5 rounded-lg border border-calm/25 bg-calm-soft p-5">
          <p className="text-sm font-bold uppercase tracking-wide text-calm">Modo revisão</p>
          <h2 className="mt-2 text-2xl font-bold text-ink">A trilha está completa.</h2>
          <p className="mt-3 text-sm leading-6 text-muted">
            Este espaço fica como revisão mínima: revisite lições, veja seu motivo pessoal e mantenha SOS e ajuda
            profissional sempre acessíveis.
          </p>
          <Link href="/trilha" className="mt-4 inline-flex rounded-md bg-calm px-4 py-3 text-sm font-bold text-white">
            Revisitar lições
          </Link>
        </section>
      )}

      <section className="grid gap-3 sm:grid-cols-4">
        <StatCard label="Trilha" value={`${progressPercent}%`} />
        <StatCard label="XP total" value={`${state.xp} XP`} tone="sun" />
        <StatCard label="Dias limpos" value={`${state.cleanDaysTotal}`} />
        <StatCard label="R$ não apostados" value={formatCurrency(state.moneyNotBet)} tone="coral" />
      </section>

      <section className="mt-5 rounded-lg border border-line bg-white p-5 shadow-soft">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-wide text-calm">Árvore da trilha</p>
            <h2 className="mt-2 text-xl font-bold text-ink">{state.completedLessons.length} de {allLessons.length} lições</h2>
            <p className="mt-2 text-sm leading-6 text-muted">
              Cada lição concluída rende {XP_PER_LESSON} XP fixos. Nenhum ponto depende de sorte.
            </p>
          </div>
          <div className="relative h-32 w-full max-w-sm overflow-hidden rounded-lg bg-paper p-4">
            <div className="absolute bottom-4 left-1/2 h-24 w-3 -translate-x-1/2 rounded-full bg-line" />
            <div
              className="absolute bottom-4 left-1/2 w-3 -translate-x-1/2 rounded-full bg-calm transition-all"
              style={{ height: `${Math.max(8, progressPercent)}%` }}
            />
            {units.map((unit, index) => {
              const unitProgress = getUnitProgress(state, unit);
              return (
                <div
                  key={unit.id}
                  className={`absolute h-8 w-8 rounded-full border-4 ${
                    unitProgress.percent === 100 ? "border-calm bg-calm-soft" : "border-line bg-white"
                  }`}
                  style={{
                    left: `${18 + index * 16}%`,
                    bottom: `${18 + index * 13}%`
                  }}
                  title={unit.title}
                />
              );
            })}
          </div>
        </div>
      </section>

      <section className="mt-5 grid gap-4 sm:grid-cols-2">
        {units.map((unit) => {
          const progress = getUnitProgress(state, unit);
          return (
            <div key={unit.id} className="rounded-lg border border-line bg-white p-5">
              <p className="text-sm font-bold text-calm">Unidade {unit.number}</p>
              <h3 className="mt-1 text-lg font-bold text-ink">{unit.title}</h3>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-paper">
                <div className="h-full bg-calm" style={{ width: `${progress.percent}%` }} />
              </div>
              <p className="mt-3 text-sm text-muted">{progress.completed}/{progress.total} lições concluídas</p>
            </div>
          );
        })}
      </section>

      <section className="mt-5 rounded-lg border border-line bg-white p-5 shadow-soft">
        <p className="text-sm font-bold uppercase tracking-wide text-calm">Badges</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {badges.map((badge) => {
            const earned = state.earnedBadges.includes(badge.id);
            const hydratedBadge = getBadgeById(badge.id);
            return (
              <div
                key={badge.id}
                className={`rounded-lg border p-4 ${
                  earned ? "border-calm bg-calm-soft" : "border-line bg-paper text-muted"
                }`}
              >
                <p className="text-lg font-bold text-ink">{hydratedBadge?.title ?? badge.title}</p>
                <p className="mt-2 text-sm leading-6">{earned ? "Conquistado" : badge.unlock}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="mt-5 rounded-lg border border-line bg-white p-5">
        <p className="text-sm font-bold uppercase tracking-wide text-calm">Motivo pessoal</p>
        <p className="mt-3 text-sm leading-6 text-muted">
          {state.sosReason || "Você ainda não gravou um motivo no SOS. Quando gravar, ele aparece aqui também."}
        </p>
      </section>
    </AppShell>
  );
}
