"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { AppShell } from "@/components/AppShell";
import { useApp } from "@/components/AppProvider";
import { LoadingState } from "@/components/LoadingState";
import { PrimaryButton } from "@/components/PrimaryButton";
import { StatCard } from "@/components/StatCard";
import { getTodayKey } from "@/lib/checkin";
import { formatCurrency } from "@/lib/calculations";
import { getNextLesson, getUnitForLesson } from "@/lib/progress";

export default function HomePage() {
  const router = useRouter();
  const { state, isReady, submitCheckIn } = useApp();

  useEffect(() => {
    if (isReady && !state.onboardingCompleted) {
      router.replace("/onboarding");
    }
  }, [isReady, router, state.onboardingCompleted]);

  if (!isReady || !state.onboardingCompleted) {
    return <LoadingState />;
  }

  const today = getTodayKey();
  const todayStatus = state.checkInsByDate[today];
  const nextLesson = getNextLesson(state);
  const nextLessonUnit = nextLesson ? getUnitForLesson(nextLesson.id) : undefined;

  return (
    <AppShell title="Hoje" subtitle="Um passo claro por vez. Check-in, lição curta e SOS sempre à mão.">
      <section className="rounded-lg border border-line bg-white p-5 shadow-soft">
        <p className="text-sm font-bold uppercase tracking-wide text-calm">Check-in de hoje</p>
        <h2 className="mt-2 text-xl font-bold text-ink">Como foi seu dia com apostas?</h2>

        {!todayStatus && (
          <>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <PrimaryButton onClick={() => submitCheckIn("clean")}>Hoje eu não apostei</PrimaryButton>
              <PrimaryButton variant="quiet" onClick={() => submitCheckIn("bet")}>
                Hoje eu apostei
              </PrimaryButton>
            </div>
            {state.streakFreezesAvailable > 0 && (
              <button
                onClick={() => submitCheckIn("freeze")}
                className="mt-3 w-full rounded-md border border-sun bg-sun/20 px-4 py-3 text-sm font-bold text-ink transition hover:bg-sun/30"
              >
                Usar 1 congelamento de streak hoje ({state.streakFreezesAvailable} disponível)
              </button>
            )}
          </>
        )}

        {todayStatus === "clean" && (
          <p className="mt-4 rounded-md bg-calm-soft p-4 text-sm font-semibold leading-6 text-calm">
            Check-in salvo. Hoje seu contador cresceu e o dinheiro ficou do seu lado.
          </p>
        )}

        {todayStatus === "bet" && (
          <div className="mt-4 rounded-md bg-coral/10 p-4 text-sm leading-6 text-ink">
            <p className="font-bold text-coral">Obrigado por registrar com honestidade.</p>
            <p className="mt-1">
              A streak atual recomeça, mas seu total de dias limpos, seu aprendizado e seu R$ não apostado continuam
              preservados. Uma recaída não apaga o caminho.
            </p>
          </div>
        )}

        {todayStatus === "freeze" && (
          <p className="mt-4 rounded-md bg-sun/20 p-4 text-sm font-semibold leading-6 text-ink">
            Congelamento usado. Sua streak foi preservada sem somar dia limpo ou R$.
          </p>
        )}
      </section>

      <section className="mt-5 rounded-lg border border-calm/25 bg-calm-soft p-5">
        <p className="text-sm font-bold uppercase tracking-wide text-calm">Lição do dia</p>
        {nextLesson ? (
          <>
            <h2 className="mt-2 text-2xl font-bold leading-tight text-ink">
              {nextLesson.number} {nextLesson.title}
            </h2>
            <p className="mt-2 text-sm font-semibold text-calm">{nextLessonUnit?.title}</p>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">{nextLesson.objective}</p>
            <Link
              href={`/trilha/${nextLesson.id}`}
              className="mt-5 inline-flex rounded-md bg-calm px-5 py-3 text-sm font-bold text-white transition hover:brightness-95"
            >
              Fazer lição
            </Link>
          </>
        ) : (
          <>
            <h2 className="mt-2 text-2xl font-bold text-ink">Trilha completa</h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
              Você concluiu as 20 lições. A revisão fica aberta para revisitar conteúdo, motivo pessoal e progresso.
            </p>
            <Link
              href="/progresso"
              className="mt-5 inline-flex rounded-md bg-calm px-5 py-3 text-sm font-bold text-white transition hover:brightness-95"
            >
              Ver revisão
            </Link>
          </>
        )}
      </section>

      <section className="mt-5 grid gap-3 sm:grid-cols-3">
        <StatCard label="Streak atual" value={`${state.currentStreak} dias`} tone="coral" />
        <StatCard label="Total limpo" value={`${state.cleanDaysTotal} dias`} />
        <StatCard label="R$ não apostados" value={formatCurrency(state.moneyNotBet)} tone="sun" />
      </section>

      <section className="mt-5 rounded-lg border border-line bg-white p-5">
        <h2 className="text-lg font-bold text-ink">Quando a vontade apertar</h2>
        <p className="mt-2 text-sm leading-6 text-muted">
          Abra o SOS para respirar, adiar por 15 minutos, ler seu motivo pessoal ou buscar ajuda.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link href="/sos" className="rounded-md bg-coral px-4 py-3 text-sm font-bold text-white">
            Abrir SOS
          </Link>
          <Link href="/ajuda" className="rounded-md border border-line bg-paper px-4 py-3 text-sm font-bold text-ink">
            Ajuda profissional
          </Link>
        </div>
      </section>
    </AppShell>
  );
}
