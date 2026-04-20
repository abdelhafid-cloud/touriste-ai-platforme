"use client";

import { BoltIcon, ChatBubbleOvalLeftEllipsisIcon, SparklesIcon } from "@heroicons/react/24/outline";

import { InfoCard } from "@/components/landing/info-card";
import { Reveal } from "@/components/landing/reveal";
import { SectionShell } from "@/components/landing/section-shell";
import { SectionTitle } from "@/components/landing/section-title";

const cards = [
  {
    title: "Objectif 1: Simplifier le choix | الهدف 1: تبسيط الاختيار",
    description:
      "Permettre a chaque visiteur de trouver rapidement quoi faire et ou dormir sans perdre du temps.",
    icon: BoltIcon,
  },
  {
    title: "Objectif 2: Valoriser le Maroc | الهدف 2: إبراز المغرب",
    description:
      "Mettre en avant la richesse culturelle marocaine: villes imperiales, desert, montagne, mer et artisanat local.",
    icon: ChatBubbleOvalLeftEllipsisIcon,
  },
  {
    title: "Objectif 3: Decision claire avec IA | الهدف 3: قرار أوضح بالذكاء الاصطناعي",
    description:
      "Utiliser l'IA pour vous recommander les bons plans selon votre style de voyage: aventure, famille, luxe ou economique.",
    icon: SparklesIcon,
  },
];

export function WhatWeDoSection() {
  return (
    <SectionShell
      id="what-we-do"
      className="bg-[linear-gradient(180deg,rgba(225,229,237,0.5),rgba(247,247,248,0.95))]"
    >
      <Reveal>
        <SectionTitle
          label="Notre objectif | هدفنا"
          title="Aider chaque touriste a vivre le meilleur du Maroc"
          arabicTitle="هدفنا هو مساعدة كل سائح على عيش افضل تجربة في المغرب"
          description="Notre mission est de rendre le voyage au Maroc plus facile, plus fiable et plus personnalise grace a l'intelligence artificielle."
        />
      </Reveal>
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {cards.map((card, index) => (
          <InfoCard
            key={card.title}
            index={index}
            icon={card.icon}
            title={card.title}
            description={card.description}
          />
        ))}
      </div>
    </SectionShell>
  );
}
