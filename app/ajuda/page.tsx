"use client";

import Link from "next/link";
import { AppShell } from "@/components/AppShell";

const helpItems = [
  {
    title: "CVV 188",
    description:
      "Apoio emocional gratuito e sigiloso, 24 horas por dia. Ligue 188 ou acesse o site para chat e outros canais.",
    href: "https://cvv.org.br/",
    cta: "Abrir CVV"
  },
  {
    title: "Jogadores Anônimos Brasil",
    description:
      "Grupos de apoio para pessoas que desejam parar de jogar, com reuniões presenciais e orientações de contato.",
    href: "https://jogadoresanonimos.com.br/",
    cta: "Abrir JA Brasil"
  },
  {
    title: "CAPS, UBS ou psicólogo",
    description:
      "Procure a rede de saúde da sua cidade, uma UBS, CAPS ou um psicólogo. Em sofrimento intenso, busque atendimento de urgência.",
    href: "https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/s/saude-mental",
    cta: "Ver saúde mental no SUS"
  }
];

export default function HelpPage() {
  return (
    <AppShell title="Ajuda" subtitle="O ZeroBet apoia, mas não substitui cuidado profissional.">
      <section className="rounded-lg border border-coral/25 bg-coral/10 p-5">
        <h2 className="text-xl font-bold text-ink">Este app não é tratamento.</h2>
        <p className="mt-3 text-sm leading-6 text-muted">
          Se a aposta está trazendo dívida, sofrimento, segredo, risco para você ou sua família, procurar ajuda é um
          passo de cuidado. Você não precisa esperar piorar.
        </p>
      </section>

      <section className="mt-5 grid gap-4">
        {helpItems.map((item) => (
          <article key={item.title} className="rounded-lg border border-line bg-white p-5 shadow-soft">
            <h2 className="text-xl font-bold text-ink">{item.title}</h2>
            <p className="mt-3 text-sm leading-6 text-muted">{item.description}</p>
            <a
              href={item.href}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex rounded-md bg-calm px-4 py-3 text-sm font-bold text-white"
            >
              {item.cta}
            </a>
          </article>
        ))}
      </section>

      <section className="mt-5 rounded-lg border border-line bg-white p-5">
        <h2 className="text-lg font-bold text-ink">Um passo possível agora</h2>
        <p className="mt-2 text-sm leading-6 text-muted">
          Se falar com alguém parece difícil, comece copiando uma frase simples: "Estou com dificuldade com apostas e
          preciso de ajuda para parar." Envie para uma pessoa de confiança ou leve para um serviço de saúde.
        </p>
        <Link href="/sos" className="mt-4 inline-flex rounded-md border border-line bg-paper px-4 py-3 text-sm font-bold text-ink">
          Voltar ao SOS
        </Link>
      </section>
    </AppShell>
  );
}
