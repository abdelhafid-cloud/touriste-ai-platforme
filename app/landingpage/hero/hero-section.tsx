"use client";

import { ArrowRightIcon, CheckCircleIcon } from "@heroicons/react/24/outline";

import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/landing/reveal";
import { SectionShell } from "@/components/landing/section-shell";
import { Logo } from "@/components/logo";
import { useAuth } from "@/lib/auth";

type HeroSectionProps = {
  onNavigate: (sectionId: string) => void;
};

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const { isAuthenticated } = useAuth();

  return (
    <SectionShell
      id="hero"
      className="pb-20 pt-12 md:pt-16"
      innerClassName="max-w-7xl"
    >
      <div className="grid items-center gap-12 lg:grid-cols-[1.35fr_0.65fr] xl:gap-16">
        <Reveal>
          <span className="inline-flex rounded-full border border-[#c7cfdb] bg-white/75 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#324867]">
            Plateforme de tourisme marocain
          </span>
          <p dir="rtl" lang="ar" className="mt-3 font-arabic-heading text-base font-semibold text-[#324867] md:text-lg">
            منصة سياحية مغربية ذكية
          </p>
          <h1 className="mt-6 max-w-4xl font-heading text-4xl font-semibold leading-[1.02] tracking-tight text-[#202A3B] md:text-6xl lg:text-7xl">
            Decouvrez le Maroc avec des recommandations intelligentes et des sejours qui vous ressemblent.
          </h1>
          <p
            dir="rtl"
            lang="ar"
            className="mt-4 max-w-4xl font-arabic-heading text-2xl font-semibold leading-tight text-[#324867] md:text-4xl"
          >
            اكتشف المغرب بتوصيات ذكية وتجارب تناسب اسلوب سفرك.
          </p>
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-[#324867] md:text-lg">
            MoroTrips est votre guide touristique digital pour organiser un voyage complet au Maroc: hebergement, activites et itineraire personnalise.
          </p>
          <p dir="rtl" lang="ar" className="mt-3 max-w-3xl font-arabic-heading text-base leading-relaxed text-[#324867] md:text-lg">
            MoroTrips هو دليلك السياحي الرقمي لتنظيم رحلة كاملة في المغرب: اقامة وانشطة ومسار مخصص.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            {isAuthenticated ? (
              <Button
                href="/dashboard"
                size="lg"
                className="group bg-[#FF5A2A] text-white hover:bg-[#e54d20]"
              >
                Go To Dashboard
                <span className="ml-1 font-arabic-heading" dir="rtl" lang="ar">لوحة التحكم</span>
                <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Button>
            ) : (
              <Button
                href="/login"
                size="lg"
                className="group bg-[#FF5A2A] text-white hover:bg-[#e54d20]"
              >
                Commencer maintenant
                <span className="ml-1 font-arabic-heading" dir="rtl" lang="ar">ابدأ التجربة المجانية</span>
                <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Button>
            )}
            <Button
              variant="outline"
              size="lg"
              onClick={() => onNavigate("what-we-do")}
              className="border-[#324867]/35 bg-white/80 text-[#324867] hover:bg-[#324867]/10"
            >
              Trouver mon voyage
              <span className="ml-1 font-arabic-heading" dir="rtl" lang="ar">ابحث عن رحلتي</span>
            </Button>
          </div>
          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm text-[#324867]">
            {[
              { en: "500+ plans touristiques au Maroc", ar: "أكثر من 500 خطة سياحية في المغرب" },
              { en: "IA qui apprend vos preferences", ar: "ذكاء اصطناعي يتعلم تفضيلاتك" },
              { en: "Itineraires adaptes a votre budget", ar: "مسارات مناسبة لميزانيتك" },
            ].map((item) => (
              <span key={item.en} className="inline-flex items-center gap-2">
                <CheckCircleIcon className="h-4 w-4 text-[#FF5A2A]" />
                <span>{item.en}</span>
                <span className="font-arabic-heading" dir="rtl" lang="ar">{item.ar}</span>
              </span>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="relative overflow-hidden rounded-[2rem] border border-[#cfd3dc] bg-white/82 p-6 shadow-[0_25px_70px_-35px_rgba(32,42,59,0.55)] backdrop-blur">
            <div className="absolute -right-16 -top-14 h-44 w-44 rounded-full bg-[#cdd7e7] blur-2xl" />
            <div className="absolute -bottom-16 -left-14 h-40 w-40 rounded-full bg-[#ffb59f]/80 blur-2xl" />
            <div className="relative space-y-4">
              <div className="rounded-2xl border border-[#d3d8e3] bg-white p-4">
                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-[#324867]">
                  <Logo className="h-4 w-4" />
                  Cette semaine
                </div>
                <p className="mt-2 text-3xl font-semibold text-[#202A3B]">+21.4%</p>
                <p className="mt-1 text-sm text-[#324867]">Suggestions IA acceptees</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-2xl border border-[#d3d8e3] bg-white p-4">
                  <p className="text-xs uppercase tracking-[0.12em] text-[#324867]">Villes</p>
                  <p className="mt-2 text-xl font-semibold text-[#202A3B]">28</p>
                </div>
                <div className="rounded-2xl border border-[#d3d8e3] bg-white p-4">
                  <p className="text-xs uppercase tracking-[0.12em] text-[#324867]">IA Match</p>
                  <p className="mt-2 text-xl font-semibold text-[#202A3B]">92%</p>
                </div>
              </div>
              <div className="rounded-2xl bg-[#202A3B] p-5 text-white">
                <p className="text-xs uppercase tracking-[0.14em] text-[#d5deed]">Assistant IA Voyage</p>
                <p className="mt-2 text-sm leading-relaxed text-[#e9edf5]">
                  L'IA vous aide a choisir destination, activites et logement en quelques secondes.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </SectionShell>
  );
}
