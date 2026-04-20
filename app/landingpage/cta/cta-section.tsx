"use client";

import { ArrowRightIcon } from "@heroicons/react/24/outline";

import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/landing/reveal";
import { SectionShell } from "@/components/landing/section-shell";

import { useAuth } from "@/lib/auth";

type CtaSectionProps = {
  onNavigateHome: () => void;
};

export function CtaSection({ onNavigateHome }: CtaSectionProps) {
  const { isAuthenticated } = useAuth();

  return (
    <SectionShell id="cta" className="pb-20 pt-20 md:pb-24">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2rem] border border-[#2b3d58] bg-[#202A3B] px-6 py-12 text-center text-white shadow-[0_28px_70px_-35px_rgba(32,42,59,0.8)] md:px-12">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(255,90,42,0.28),transparent_42%),radial-gradient(circle_at_80%_80%,rgba(118,141,173,0.26),transparent_44%)]" />
          <div className="relative mx-auto max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#d4ddec]">
              Pret a planifier votre voyage au Maroc
            </p>
            <p dir="rtl" lang="ar" className="mt-2 font-arabic-heading text-base text-[#dfe7f5]">
              جاهز لتخطيط رحلتك في المغرب
            </p>
            <h2 className="mt-4 font-heading text-3xl font-semibold leading-tight md:text-5xl">
              Dites-nous ce que vous aimez, notre IA trouve votre meilleur plan.
            </h2>
            <p dir="rtl" lang="ar" className="mt-4 font-arabic-heading text-2xl font-semibold leading-tight text-[#dfe7f5] md:text-4xl">
              اخبرنا بما تحب، والذكاء الاصطناعي يقترح لك افضل برنامج.
            </p>
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-[#d4ddec] md:text-base">
              Precisez votre budget, vos dates et vos envies: MoroTrips vous propose des itineraires et hebergements adaptes.
            </p>
            <p dir="rtl" lang="ar" className="mx-auto mt-3 max-w-2xl font-arabic-heading text-sm leading-relaxed text-[#d4ddec] md:text-base">
              حدد ميزانيتك وتواريخك واهتماماتك، وستقترح لك MoroTrips افضل المسارات والاقامات.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              {isAuthenticated ? (
                <Button
                  href="/dashboard"
                  size="lg"
                  className="bg-[#FF5A2A] text-white hover:bg-[#e54d20]"
                >
                  Go To Dashboard
                  <span className="ml-1 font-arabic-heading" dir="rtl" lang="ar">لوحة التحكم</span>
                  <ArrowRightIcon className="h-4 w-4" />
                </Button>
              ) : (
                <Button
                  href="/login"
                  size="lg"
                  className="bg-[#FF5A2A] text-white hover:bg-[#e54d20]"
                >
                  Commencer maintenant
                  <span className="ml-1 font-arabic-heading" dir="rtl" lang="ar">ابدأ التجربة المجانية</span>
                </Button>
              )}
              <Button
                variant="outline"
                size="lg"
                onClick={onNavigateHome}
                className="border-[#8ea1be] bg-transparent text-white hover:bg-white/10"
              >
                Back To Top
                <span className="ml-1 font-arabic-heading" dir="rtl" lang="ar">العودة للأعلى</span>
              </Button>
            </div>
          </div>
        </div>
      </Reveal>
    </SectionShell>
  );
}
