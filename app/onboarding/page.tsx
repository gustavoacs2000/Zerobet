"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useEffect, useState } from "react";
import { useApp } from "@/components/AppProvider";
import { LoadingState } from "@/components/LoadingState";
import { PrimaryButton } from "@/components/PrimaryButton";

const triggerOptions = ["Tédio", "Notificações", "Jogo ao vivo", "Álcool", "Emoção forte", "Amigos"];

export default function OnboardingPage() {
  const router = useRouter();
  const { state, isReady, completeOnboarding } = useApp();
  const [weeklyBetAmount, setWeeklyBetAmount] = useState("");
  const [triggers, setTriggers] = useState<string[]>([]);

  useEffect(() => {
    if (isReady && state.onboardingCompleted) {
      router.replace("/");
    }
  }, [isReady, router, state.onboardingCompleted]);

  if (!isReady) {
    return <LoadingState />;
  }

  function toggleTrigger(trigger: string) {
    setTriggers((current) =>
      current.includes(trigger) ? current.filter((item) => item !== trigger) : [...current, trigger]
    );
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parsedAmount = Number(weeklyBetAmount.replace(",", "."));
    completeOnboarding({
      weeklyBetAmount: Number.isFinite(parsedAmount) && parsedAmount > 0 ? parsedAmount : 0,
      triggers
    });
    router.replace("/");
  }

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-3xl flex-col justify-center px-4 py-8">
      <div className="mb-8">
        <p className="text-sm font-bold uppercase tracking-wide text-calm">ZeroBet</p>
        <h1 className="mt-3 text-3xl font-bold leading-tight text-ink sm:text-4xl">
          Um apoio simples para reduzir ou parar apostas.
        </h1>
        <p className="mt-4 text-base leading-7 text-muted">
          Este app é uma ferramenta de autoajuda e educação financeira. Ele ajuda você a acompanhar dias sem
          apostar, aprender como as bets funcionam e atravessar momentos de fissura.
        </p>
      </div>

      <div className="mb-6 rounded-lg border border-coral/25 bg-coral/10 p-4 text-sm leading-6 text-ink">
        <strong>Este app não substitui acompanhamento profissional.</strong> Se a situação estiver pesada, procure
        ajuda. A tela de ajuda fica sempre disponível e reúne CVV, Jogadores Anônimos e orientação para CAPS ou
        psicólogo.{" "}
        <Link href="/ajuda" className="font-bold text-coral underline">
          Ver caminhos de ajuda
        </Link>
      </div>

      <form onSubmit={handleSubmit} className="rounded-lg border border-line bg-white p-5 shadow-soft">
        <label className="block">
          <span className="text-sm font-bold text-ink">Quanto você aposta por semana, em média?</span>
          <span className="mt-1 block text-sm leading-6 text-muted">
            Use uma estimativa em R$. Esse valor alimenta o contador de R$ não apostados.
          </span>
          <input
            inputMode="decimal"
            min="0"
            value={weeklyBetAmount}
            onChange={(event) => setWeeklyBetAmount(event.target.value)}
            className="mt-3 w-full rounded-md border border-line bg-paper px-4 py-3 text-lg font-semibold text-ink"
            placeholder="Ex.: 140"
          />
        </label>

        <fieldset className="mt-6">
          <legend className="text-sm font-bold text-ink">Principais gatilhos, se quiser marcar</legend>
          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
            {triggerOptions.map((trigger) => (
              <label
                key={trigger}
                className={`rounded-md border px-3 py-3 text-sm font-semibold ${
                  triggers.includes(trigger)
                    ? "border-calm bg-calm-soft text-calm"
                    : "border-line bg-paper text-muted"
                }`}
              >
                <input
                  type="checkbox"
                  checked={triggers.includes(trigger)}
                  onChange={() => toggleTrigger(trigger)}
                  className="mr-2 accent-calm"
                />
                {trigger}
              </label>
            ))}
          </div>
        </fieldset>

        <PrimaryButton type="submit" className="mt-6 w-full">
          Começar
        </PrimaryButton>
      </form>
    </main>
  );
}
