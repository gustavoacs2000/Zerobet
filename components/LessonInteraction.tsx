"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useApp } from "@/components/AppProvider";
import { PrimaryButton } from "@/components/PrimaryButton";
import {
  compoundDebt,
  expectedAnnualLoss,
  formatCurrency,
  historicNetLoss,
  monthlyFromWeekly,
  savedMoneyProjection
} from "@/lib/calculations";
import { getNextLesson, isLessonCompleted } from "@/lib/progress";
import type { Lesson } from "@/types/content";

function toNumber(value: string) {
  const parsed = Number(value.replace(",", "."));
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
}

function NumberField({
  label,
  value,
  onChange,
  suffix
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  suffix?: string;
}) {
  return (
    <label className="block">
      <span className="text-sm font-bold text-ink">{label}</span>
      <div className="mt-2 flex items-center rounded-md border border-line bg-paper px-3">
        <input
          inputMode="decimal"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="w-full bg-transparent py-3 text-base font-semibold text-ink outline-none"
        />
        {suffix && <span className="shrink-0 text-sm font-semibold text-muted">{suffix}</span>}
      </div>
    </label>
  );
}

function numberRecord(value: Record<string, number>) {
  return value;
}

export function LessonInteraction({ lesson }: { lesson: Lesson }) {
  const {
    state,
    completeLesson,
    saveLessonAnswer,
    saveReflection,
    updateTriggers
  } = useApp();
  const completed = isLessonCompleted(state, lesson.id);
  const nextLesson = getNextLesson(state);
  const savedAnswer = state.lessonAnswers[lesson.id];

  const [selectedOption, setSelectedOption] = useState(
    typeof savedAnswer === "object" && savedAnswer && !Array.isArray(savedAnswer)
      ? String(savedAnswer.selected ?? "")
      : ""
  );
  const [reflection, setReflection] = useState(
    typeof savedAnswer === "string" ? savedAnswer : state.reflections[lesson.id] ?? ""
  );
  const [classification, setClassification] = useState<Record<string, string>>(
    typeof savedAnswer === "object" && savedAnswer && !Array.isArray(savedAnswer)
      ? Object.fromEntries(Object.entries(savedAnswer).map(([key, value]) => [key, String(value)]))
      : {}
  );
  const [selectedTriggers, setSelectedTriggers] = useState<string[]>(state.triggers);
  const [practiceDone, setPracticeDone] = useState<Record<string, boolean>>({});
  const [listSelections, setListSelections] = useState<string[]>([]);
  const [listText, setListText] = useState("");

  const [weeklyAmount, setWeeklyAmount] = useState(String(state.weeklyBetAmount || 0));
  const [deposits, setDeposits] = useState("");
  const [withdrawals, setWithdrawals] = useState("");
  const [principal, setPrincipal] = useState("");
  const [monthlyRate, setMonthlyRate] = useState("8");
  const [months, setMonths] = useState("12");
  const [income, setIncome] = useState("");
  const [fixed, setFixed] = useState("");
  const [variable, setVariable] = useState("");
  const [essential, setEssential] = useState("");
  const [reserveMonths, setReserveMonths] = useState("1");

  const interaction = lesson.interaction;

  const calculatorAnswer = useMemo<Record<string, number> | null>(() => {
    if (interaction.type !== "calculator") {
      return null;
    }

    if (interaction.kind === "expected-loss") {
      const weekly = toNumber(weeklyAmount);
      return numberRecord({
        weekly,
        annualLoss: expectedAnnualLoss(weekly)
      });
    }

    if (interaction.kind === "historic-loss") {
      return numberRecord({
        deposits: toNumber(deposits),
        withdrawals: toNumber(withdrawals),
        netLoss: historicNetLoss(toNumber(deposits), toNumber(withdrawals))
      });
    }

    if (interaction.kind === "debt-interest") {
      return numberRecord({
        principal: toNumber(principal),
        monthlyRate: toNumber(monthlyRate),
        projected: compoundDebt(toNumber(principal), toNumber(monthlyRate), 12)
      });
    }

    if (interaction.kind === "saved-money") {
      const monthlyDeposit = monthlyFromWeekly(toNumber(weeklyAmount));
      return numberRecord({
        monthlyDeposit,
        monthlyRate: toNumber(monthlyRate),
        months: toNumber(months),
        projected: savedMoneyProjection(monthlyDeposit, toNumber(monthlyRate), toNumber(months))
      });
    }

    return numberRecord({
      essential: toNumber(essential),
      reserveMonths: toNumber(reserveMonths),
      target: toNumber(essential) * toNumber(reserveMonths)
    });
  }, [deposits, essential, interaction, monthlyRate, months, principal, reserveMonths, weeklyAmount, withdrawals]);

  function finishLesson() {
    if (interaction.type === "reflection") {
      saveReflection(lesson.id, reflection);
    }

    if (interaction.type === "trigger-map") {
      updateTriggers(selectedTriggers);
      saveLessonAnswer(lesson.id, selectedTriggers);
    }

    if (interaction.type === "classification") {
      saveLessonAnswer(lesson.id, classification);
    }

    if (interaction.type === "calculator" && calculatorAnswer) {
      saveLessonAnswer(lesson.id, calculatorAnswer);
    }

    if (interaction.type === "budget") {
      saveLessonAnswer(lesson.id, {
        income: toNumber(income),
        fixed: toNumber(fixed),
        variable: toNumber(variable),
        leftover: toNumber(income) - toNumber(fixed) - toNumber(variable)
      });
    }

    if (interaction.type === "list") {
      saveLessonAnswer(lesson.id, {
        selected: listSelections,
        text: listText
      });
    }

    if (interaction.type === "practice") {
      saveLessonAnswer(lesson.id, practiceDone);
    }

    completeLesson(lesson.id);
  }

  let readyToComplete = true;

  if (interaction.type === "multiple-choice") {
    readyToComplete = Boolean(selectedOption);
  }

  if (interaction.type === "classification") {
    readyToComplete = interaction.items.every((item) => classification[item.id]);
  }

  if (interaction.type === "reflection") {
    readyToComplete = reflection.trim().length > 0;
  }

  if (interaction.type === "practice") {
    readyToComplete = interaction.steps.every((step) => practiceDone[step]);
  }

  if (interaction.type === "list") {
    readyToComplete = listSelections.length > 0 || listText.trim().length > 0;
  }

  return (
    <section className="mt-6 rounded-lg border border-line bg-white p-5 shadow-soft">
      <p className="text-sm font-bold uppercase tracking-wide text-calm">{lesson.formatLabel}</p>

      {interaction.type === "multiple-choice" && (
        <div className="mt-3">
          <h2 className="text-xl font-bold text-ink">{interaction.prompt}</h2>
          <div className="mt-4 grid gap-3">
            {interaction.options.map((option) => {
              const selected = selectedOption === option.id;
              return (
                <button
                  key={option.id}
                  onClick={() => {
                    setSelectedOption(option.id);
                    saveLessonAnswer(lesson.id, { selected: option.id, correct: Boolean(option.correct) });
                  }}
                  className={`rounded-md border px-4 py-3 text-left text-sm font-semibold leading-6 transition ${
                    selected ? "border-calm bg-calm-soft text-calm" : "border-line bg-paper text-ink hover:bg-calm-soft"
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
          {selectedOption && (
            <p className="mt-4 rounded-md bg-paper p-4 text-sm leading-6 text-muted">
              {interaction.options.find((option) => option.id === selectedOption)?.feedback}
            </p>
          )}
        </div>
      )}

      {interaction.type === "calculator" && calculatorAnswer && (
        <div className="mt-3">
          <h2 className="text-xl font-bold text-ink">{interaction.title}</h2>
          <p className="mt-2 rounded-md bg-paper p-3 text-sm font-semibold text-muted">Fórmula: {interaction.formula}</p>

          {interaction.kind === "expected-loss" && "annualLoss" in calculatorAnswer && (
            <div className="mt-4 grid gap-4">
              <NumberField label="Quanto você aposta por semana?" value={weeklyAmount} onChange={setWeeklyAmount} suffix="R$" />
              <ResultBox label="Perda esperada em 12 meses" value={formatCurrency(calculatorAnswer.annualLoss ?? 0)} />
            </div>
          )}

          {interaction.kind === "historic-loss" && "netLoss" in calculatorAnswer && (
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <NumberField label="Depósitos estimados" value={deposits} onChange={setDeposits} suffix="R$" />
              <NumberField label="Saques estimados" value={withdrawals} onChange={setWithdrawals} suffix="R$" />
              <div className="sm:col-span-2">
                <ResultBox label="Resultado líquido estimado" value={formatCurrency(calculatorAnswer.netLoss ?? 0)} />
              </div>
            </div>
          )}

          {interaction.kind === "debt-interest" && "projected" in calculatorAnswer && (
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <NumberField label="Dívida atual" value={principal} onChange={setPrincipal} suffix="R$" />
              <NumberField label="Juros ao mês" value={monthlyRate} onChange={setMonthlyRate} suffix="%" />
              <div className="sm:col-span-2">
                <ResultBox label="Projeção em 1 ano" value={formatCurrency(calculatorAnswer.projected ?? 0)} />
              </div>
            </div>
          )}

          {interaction.kind === "saved-money" && "projected" in calculatorAnswer && (
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              <NumberField label="Valor semanal que ficaria com você" value={weeklyAmount} onChange={setWeeklyAmount} suffix="R$" />
              <NumberField label="Rendimento mensal simples para projeção" value={monthlyRate} onChange={setMonthlyRate} suffix="%" />
              <NumberField label="Meses guardando" value={months} onChange={setMonths} />
              <div className="sm:col-span-3">
                <ResultBox label="Valor projetado" value={formatCurrency(calculatorAnswer.projected ?? 0)} />
              </div>
            </div>
          )}

          {interaction.kind === "emergency-goal" && "target" in calculatorAnswer && (
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <NumberField label="Gasto mensal essencial" value={essential} onChange={setEssential} suffix="R$" />
              <NumberField label="Meses de reserva" value={reserveMonths} onChange={setReserveMonths} />
              <div className="sm:col-span-2">
                <ResultBox label="Meta inicial de reserva" value={formatCurrency(calculatorAnswer.target ?? 0)} />
              </div>
            </div>
          )}
        </div>
      )}

      {interaction.type === "chart" && (
        <div className="mt-3">
          <h2 className="text-xl font-bold text-ink">{interaction.prompt}</h2>
          <PredictableChart points={interaction.points} />
          <p className="mt-4 rounded-md bg-paper p-4 text-sm leading-6 text-muted">{interaction.caption}</p>
        </div>
      )}

      {interaction.type === "classification" && (
        <div className="mt-3">
          <h2 className="text-xl font-bold text-ink">{interaction.prompt}</h2>
          <div className="mt-4 grid gap-4">
            {interaction.items.map((item) => (
              <div key={item.id} className="rounded-md border border-line bg-paper p-3">
                <p className="text-sm font-bold text-ink">{item.label}</p>
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {interaction.buckets.map((bucket) => {
                    const selected = classification[item.id] === bucket.id;
                    return (
                      <button
                        key={bucket.id}
                        onClick={() => setClassification((current) => ({ ...current, [item.id]: bucket.id }))}
                        className={`rounded-md border px-3 py-2 text-sm font-semibold ${
                          selected ? "border-calm bg-calm-soft text-calm" : "border-line bg-white text-muted"
                        }`}
                      >
                        {bucket.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
          {readyToComplete && (
            <p className="mt-4 rounded-md bg-calm-soft p-4 text-sm font-semibold text-calm">
              {interaction.items.every((item) => classification[item.id] === item.bucketId)
                ? "Tudo certo. Você separou proteção real de mecanismo de aposta."
                : "Revise suas escolhas. O objetivo é enxergar o que protege você e o que só parece controle."}
            </p>
          )}
        </div>
      )}

      {interaction.type === "reflection" && (
        <div className="mt-3">
          <h2 className="text-xl font-bold text-ink">{interaction.prompt}</h2>
          <p className="mt-2 text-sm leading-6 text-muted">{interaction.helper}</p>
          <textarea
            value={reflection}
            onChange={(event) => {
              setReflection(event.target.value);
              saveReflection(lesson.id, event.target.value);
            }}
            rows={5}
            className="mt-4 w-full rounded-md border border-line bg-paper p-4 text-sm leading-6 text-ink"
            placeholder="Escreva com suas palavras..."
          />
        </div>
      )}

      {interaction.type === "trigger-map" && (
        <div className="mt-3">
          <h2 className="text-xl font-bold text-ink">{interaction.prompt}</h2>
          <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
            {interaction.options.map((option) => {
              const selected = selectedTriggers.includes(option);
              return (
                <label
                  key={option}
                  className={`rounded-md border px-3 py-3 text-sm font-semibold ${
                    selected ? "border-calm bg-calm-soft text-calm" : "border-line bg-paper text-muted"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={selected}
                    onChange={() =>
                      setSelectedTriggers((current) =>
                        selected ? current.filter((item) => item !== option) : [...current, option]
                      )
                    }
                    className="mr-2 accent-calm"
                  />
                  {option}
                </label>
              );
            })}
          </div>
        </div>
      )}

      {interaction.type === "practice" && (
        <div className="mt-3">
          <h2 className="text-xl font-bold text-ink">{interaction.prompt}</h2>
          <div className="mx-auto my-6 flex h-36 w-36 items-center justify-center rounded-full bg-calm-soft">
            <div className="breathing-circle flex h-28 w-28 items-center justify-center rounded-full bg-calm text-center text-sm font-bold text-white">
              Respire
            </div>
          </div>
          <div className="grid gap-2">
            {interaction.steps.map((step) => (
              <label key={step} className="rounded-md border border-line bg-paper p-3 text-sm font-semibold text-ink">
                <input
                  type="checkbox"
                  checked={Boolean(practiceDone[step])}
                  onChange={(event) => setPracticeDone((current) => ({ ...current, [step]: event.target.checked }))}
                  className="mr-2 accent-calm"
                />
                {step}
              </label>
            ))}
          </div>
        </div>
      )}

      {interaction.type === "budget" && (
        <div className="mt-3">
          <h2 className="text-xl font-bold text-ink">{interaction.prompt}</h2>
          <p className="mt-2 rounded-md bg-paper p-3 text-sm font-semibold text-muted">Fórmula: {interaction.formula}</p>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            <NumberField label="Renda mensal" value={income} onChange={setIncome} suffix="R$" />
            <NumberField label="Gastos fixos" value={fixed} onChange={setFixed} suffix="R$" />
            <NumberField label="Gastos variáveis" value={variable} onChange={setVariable} suffix="R$" />
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <ResultBox label="Sobra estimada" value={formatCurrency(toNumber(income) - toNumber(fixed) - toNumber(variable))} />
            <ResultBox label="Referência 20% para futuro" value={formatCurrency(toNumber(income) * 0.2)} />
          </div>
        </div>
      )}

      {interaction.type === "list" && (
        <div className="mt-3">
          <h2 className="text-xl font-bold text-ink">{interaction.prompt}</h2>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            {interaction.suggestions.map((suggestion) => {
              const selected = listSelections.includes(suggestion);
              return (
                <label
                  key={suggestion}
                  className={`rounded-md border px-3 py-3 text-sm font-semibold ${
                    selected ? "border-calm bg-calm-soft text-calm" : "border-line bg-paper text-muted"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={selected}
                    onChange={() =>
                      setListSelections((current) =>
                        selected ? current.filter((item) => item !== suggestion) : [...current, suggestion]
                      )
                    }
                    className="mr-2 accent-calm"
                  />
                  {suggestion}
                </label>
              );
            })}
          </div>
          <textarea
            value={listText}
            onChange={(event) => setListText(event.target.value)}
            rows={4}
            className="mt-4 w-full rounded-md border border-line bg-paper p-4 text-sm leading-6 text-ink"
            placeholder="Outras ideias que combinam com sua rotina..."
          />
        </div>
      )}

      <div className="mt-6 border-t border-line pt-5">
        {completed ? (
          <div className="rounded-md bg-calm-soft p-4">
            <p className="font-bold text-calm">Lição concluída. +10 XP previsíveis pelo esforço.</p>
            <div className="mt-4 flex flex-wrap gap-3">
              {nextLesson ? (
                <Link href={`/trilha/${nextLesson.id}`} className="rounded-md bg-calm px-4 py-3 text-sm font-bold text-white">
                  Próxima lição
                </Link>
              ) : (
                <Link href="/progresso" className="rounded-md bg-calm px-4 py-3 text-sm font-bold text-white">
                  Ver revisão
                </Link>
              )}
              <Link href="/trilha" className="rounded-md border border-line bg-white px-4 py-3 text-sm font-bold text-ink">
                Voltar para trilha
              </Link>
            </div>
          </div>
        ) : (
          <PrimaryButton onClick={finishLesson} disabled={!readyToComplete} className="w-full">
            Concluir lição (+10 XP)
          </PrimaryButton>
        )}
      </div>
    </section>
  );
}

function ResultBox({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-calm/20 bg-calm-soft p-4">
      <p className="text-xs font-bold uppercase tracking-wide text-calm">{label}</p>
      <p className="mt-2 text-2xl font-bold text-ink">{value}</p>
    </div>
  );
}

function PredictableChart({ points }: { points: { label: string; value: number }[] }) {
  const min = Math.min(...points.map((point) => point.value));
  const max = Math.max(...points.map((point) => point.value));
  const range = max - min || 1;
  const width = 320;
  const height = 180;
  const padding = 24;
  const polyline = points
    .map((point, index) => {
      const x = padding + (index / (points.length - 1)) * (width - padding * 2);
      const y = height - padding - ((point.value - min) / range) * (height - padding * 2);
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <div className="mt-4 overflow-hidden rounded-lg border border-line bg-paper p-3">
      <svg viewBox={`0 0 ${width} ${height}`} className="h-auto w-full" role="img" aria-label="Curva de perda pré-calculada">
        <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} stroke="#dce6e1" strokeWidth="2" />
        <line x1={padding} y1={padding} x2={padding} y2={height - padding} stroke="#dce6e1" strokeWidth="2" />
        <polyline fill="none" stroke="#0f8a8a" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" points={polyline} />
        {points.map((point, index) => {
          const x = padding + (index / (points.length - 1)) * (width - padding * 2);
          const y = height - padding - ((point.value - min) / range) * (height - padding * 2);
          return <circle key={point.label} cx={x} cy={y} r="4" fill="#e76f51" />;
        })}
      </svg>
    </div>
  );
}
