"use client";

import { Reveal } from "@/components/landing/reveal";
import { SectionShell } from "@/components/landing/section-shell";
import { SectionTitle } from "@/components/landing/section-title";

export function AiAssistantSection() {
  return (
    <SectionShell id="ai-assistant" className="bg-[linear-gradient(180deg,rgba(225,229,237,0.5),rgba(247,247,248,0.95))]">
      <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <Reveal>
          <SectionTitle
            label="Assistant IA | المساعد الذكي"
            title="Une IA qui trouve ce que vous voulez"
            arabicTitle="ذكاء اصطناعي يساعدك على إيجاد ما تريد"
            description="Notre moteur comprend votre recherche et vous aide a choisir le bon voyage, la bonne activite et le bon hebergement au Maroc."
          />
          <p dir="rtl" lang="ar" className="mt-4 max-w-2xl font-arabic-heading text-base leading-relaxed text-[#324867] md:text-lg">
            محركنا يفهم بحثك ويساعدك على اختيار الرحلة المناسبة والنشاط المناسب والإقامة المناسبة في المغرب.
          </p>
        </Reveal>

        <div className="grid gap-4">
          <div className="rounded-[1.75rem] border border-[#d2d7e1] bg-white p-5 shadow-[0_20px_55px_-34px_rgba(32,42,59,0.45)]">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#324867]">1. Ce que vous cherchez</p>
            <p className="mt-2 text-sm text-[#324867]">Budget, dates, ville, style de voyage.</p>
          </div>
          <div className="rounded-[1.75rem] border border-[#d2d7e1] bg-white p-5 shadow-[0_20px_55px_-34px_rgba(32,42,59,0.45)]">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#324867]">2. L'IA analyse</p>
            <p className="mt-2 text-sm text-[#324867]">Elle compare les destinations, les logements et les activites qui correspondent le mieux.</p>
          </div>
          <div className="rounded-[1.75rem] border border-[#d2d7e1] bg-[#202A3B] p-5 text-white shadow-[0_20px_55px_-34px_rgba(32,42,59,0.45)]">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#d4ddec]">3. Vous recevez un plan</p>
            <p className="mt-2 text-sm text-[#e9edf5]">Un parcours clair, simple et adapte a votre besoin.</p>
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
