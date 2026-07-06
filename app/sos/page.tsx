"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { AppShell } from "@/components/AppShell";
import { useApp } from "@/components/AppProvider";
import { LoadingState } from "@/components/LoadingState";
import { PrimaryButton } from "@/components/PrimaryButton";

const FIFTEEN_MINUTES = 15 * 60;

function formatRemaining(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  const rest = seconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(rest).padStart(2, "0")}`;
}

export default function SosPage() {
  const router = useRouter();
  const { state, isReady, updateSosReason } = useApp();
  const [remaining, setRemaining] = useState(FIFTEEN_MINUTES);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (isReady && !state.onboardingCompleted) {
      router.replace("/onboarding");
    }
  }, [isReady, router, state.onboardingCompleted]);

  useEffect(() => {
    if (!running || remaining <= 0) {
      return;
    }

    const id = window.setInterval(() => {
      setRemaining((current) => Math.max(0, current - 1));
    }, 1000);

    return () => window.clearInterval(id);
  }, [remaining, running]);

  const timerDone = remaining === 0;

  const timerMessage = useMemo(() => {
    if (timerDone) {
      return "Você atravessou 15 minutos. Repare se a intensidade mudou antes de decidir qualquer coisa.";
    }

    if (running) {
      return "A fissura costuma passar como onda. Neste bloco, sua tarefa é só adiar.";
    }

    return "Quando a vontade vier forte, adiar 15 minutos já muda o jogo interno.";
  }, [running, timerDone]);

  if (!isReady || !state.onboardingCompleted) {
    return <LoadingState />;
  }

  return (
    <AppShell title="SOS" subtitle="Uma camada de segurança para atravessar fissura sem julgamento.">
      <section className="rounded-lg border border-line bg-white p-5 shadow-soft">
        <p className="text-sm font-bold uppercase tracking-wide text-calm">Respiração guiada</p>
        <div className="mx-auto my-6 flex h-48 w-48 items-center justify-center rounded-full bg-calm-soft">
          <div className="breathing-circle flex h-36 w-36 items-center justify-center rounded-full bg-calm text-center text-base font-bold text-white">
            Inspirar
            <br />
            expirar
          </div>
        </div>
        <p className="text-center text-sm leading-6 text-muted">
          Fique com o círculo por cerca de 1 minuto. Não precisa fazer perfeito; só voltar para o corpo.
        </p>
      </section>

      <section className="mt-5 rounded-lg border border-line bg-white p-5 shadow-soft">
        <p className="text-sm font-bold uppercase tracking-wide text-coral">Adie 15 minutos</p>
        <p className="mt-3 text-5xl font-bold text-ink">{formatRemaining(remaining)}</p>
        <p className="mt-3 text-sm leading-6 text-muted">{timerMessage}</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <PrimaryButton onClick={() => setRunning(true)} disabled={running && !timerDone}>
            Iniciar
          </PrimaryButton>
          <PrimaryButton
            variant="quiet"
            onClick={() => {
              setRunning(false);
              setRemaining(FIFTEEN_MINUTES);
            }}
          >
            Reiniciar
          </PrimaryButton>
        </div>
      </section>

      <section className="mt-5 rounded-lg border border-line bg-white p-5 shadow-soft">
        <label className="block">
          <span className="text-sm font-bold uppercase tracking-wide text-calm">Meu motivo</span>
          <span className="mt-2 block text-sm leading-6 text-muted">
            Escreva algo que você queira ler quando a vontade vier. Fica salvo só neste aparelho.
          </span>
          <textarea
            value={state.sosReason}
            onChange={(event) => updateSosReason(event.target.value)}
            rows={5}
            className="mt-4 w-full rounded-md border border-line bg-paper p-4 text-sm leading-6 text-ink"
            placeholder="Eu quero parar porque..."
          />
        </label>
      </section>

      <section className="mt-5 rounded-lg border border-coral/25 bg-coral/10 p-5">
        <h2 className="text-lg font-bold text-ink">Ajuda profissional</h2>
        <p className="mt-2 text-sm leading-6 text-muted">
          Se estiver em risco, em crise ou sentindo que não consegue segurar sozinho, procure apoio agora.
        </p>
        <Link href="/ajuda" className="mt-4 inline-flex rounded-md bg-coral px-4 py-3 text-sm font-bold text-white">
          Ver caminhos de ajuda
        </Link>
      </section>
    </AppShell>
  );
}
