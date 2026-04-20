"use client";

import { CheckCircleIcon } from "@heroicons/react/24/outline";

import { Reveal } from "@/components/landing/reveal";
import { SectionShell } from "@/components/landing/section-shell";
import { SectionTitle } from "@/components/landing/section-title";

const points = [
  "Recommandations IA selon votre style de voyage",
  "Parcours touristique clair de la recherche a la reservation",
  "Experience locale authentique et securisee dans tout le Maroc",
];

export function OurObjectiveSection() {
  return (
    <SectionShell id="our-objective" className="bg-white/38">
      <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-start">
        <Reveal>
          <SectionTitle
            label="Pourquoi nous choisir | لماذا تختارنا"
            title="Une experience touristique simple, locale et intelligente"
            arabicTitle="تجربة سياحية سهلة ومحلية وذكية"
            description="Les voyageurs nous choisissent pour la clarté des choix, la richesse des offres et la pertinence des suggestions IA."
          />
          <div className="mt-8 space-y-4">
            {points.map((item) => (
              <div
                key={item}
                className="inline-flex w-full items-start gap-3 rounded-2xl border border-[#d2d7e1] bg-white/80 px-4 py-3 text-sm text-[#324867]"
              >
                <CheckCircleIcon className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#FF5A2A]" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </Reveal>

        <div className="grid gap-5">
          <div className="rounded-[2rem] border border-[#d2d7e1] bg-white/90 p-6 shadow-[0_24px_60px_-36px_rgba(32,42,59,0.45)]">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#324867]">Objectif principal</p>
            <h3 className="mt-3 text-2xl font-semibold text-[#202A3B]">Guider, inspirer, simplifier</h3>
            <p className="mt-3 text-sm leading-relaxed text-[#324867]">
              MoroTrips aide le visiteur a passer de l'idee au plan concret avec des suggestions fiables, rapides et adaptees.
            </p>
            <p dir="rtl" lang="ar" className="mt-3 font-arabic-heading text-sm leading-relaxed text-[#324867]">
              MoroTrips يساعد السائح على الانتقال من الفكرة إلى خطة واضحة عبر اقتراحات موثوقة وسريعة ومناسبة له.
            </p>
          </div>

          <div className="rounded-[2rem] border border-[#d2d7e1] bg-[#202A3B] p-6 text-white shadow-[0_24px_60px_-36px_rgba(32,42,59,0.65)]">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#d4ddec]">IA en action</p>
            <h3 className="mt-3 text-2xl font-semibold">Des idées de voyage en quelques secondes</h3>
            <p className="mt-3 text-sm leading-relaxed text-[#e9edf5]">
              Dites votre budget, votre ville de depart et votre style de voyage, puis laissez l'IA construire une proposition claire.
            </p>
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
