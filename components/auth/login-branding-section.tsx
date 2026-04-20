"use client";

import { Logo } from "@/components/logo";

export function LoginBrandingSection() {
  return (
    <div className="relative hidden overflow-hidden border-r border-white/30 bg-[radial-gradient(460px_220px_at_16%_0%,rgba(255,90,42,0.35),transparent_65%),radial-gradient(420px_260px_at_88%_100%,rgba(162,193,28,0.2),transparent_66%),linear-gradient(160deg,#202A3B_0%,#324867_58%,#2b3f5c_100%)] px-10 py-12 lg:flex lg:flex-col lg:gap-10">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -left-20 top-12 h-56 w-56 rounded-full border border-white/20 bg-white/5 blur-2xl" />
        <div className="absolute -bottom-16 right-12 h-52 w-52 rounded-full bg-[#FF5A2A]/20 blur-3xl" />
        <div className="absolute right-16 top-16 h-24 w-24 rounded-2xl border border-white/20 bg-white/5 backdrop-blur-md" />
      </div>

      <div className="relative z-10 max-w-md">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/90">
          <Logo className="h-4 w-4" />
          Morotrips Smart Experience
        </div>

        <h2 className="mt-6 font-heading text-4xl font-semibold leading-tight text-white sm:text-5xl">
          Decouvrez le Maroc autrement.
        </h2>
        <p className="mt-4 text-base leading-relaxed text-white/80">
          Entrez dans un univers premium ou chaque detail de votre voyage est personnalise grace a l&apos;intelligence touristique.
        </p>
        <p dir="rtl" lang="ar" className="mt-5 font-arabic-heading text-2xl font-semibold leading-relaxed text-white/90">
          عِش المغرب بتجربة سياحية ذكية، فاخرة، ومليئة بالاكتشاف.
        </p>
      </div>

      <div className="relative z-10 mt-auto rounded-lg border border-white/30 bg-white/10 px-6 py-5 text-sm text-white/90">
        <div className="space-y-4 text-sm text-white/90">
          {[
            {
              frTitle: "500+ plans touristiques",
              frDesc: "Destinations premium au Maroc",
              arTitle: "أكثر من 500 خطة سياحية",
              arDesc: "وجهات فاخرة داخل المغرب",
            },
            {
              frTitle: "IA personnalisee",
              frDesc: "Recommandations adaptees a vos preferences",
              arTitle: "ذكاء اصطناعي مخصص",
              arDesc: "توصيات تناسب تفضيلاتك بدقة",
            },
            {
              frTitle: "Itineraires sur mesure",
              frDesc: "Voyages ajustes a votre budget et style",
              arTitle: "مسارات حسب الطلب",
              arDesc: "رحلات مناسبة لميزانيتك واسلوبك",
            },
          ].map((item, idx) => (
            <div key={idx} className="flex items-start gap-3">
              <div className="mt-1.5 h-2 w-2 flex-shrink-0 rounded-full bg-[#FF5A2A]" />
              <div className="grid flex-1 grid-cols-2 gap-4">
                <div>
                  <p className="font-semibold">{item.frTitle}</p>
                  <p className="text-white/70">{item.frDesc}</p>
                </div>
                <div className="text-right">
                  <p dir="rtl" lang="ar" className="font-arabic-heading font-semibold text-white/90">
                    {item.arTitle}
                  </p>
                  <p dir="rtl" lang="ar" className="font-arabic-heading text-white/70">
                    {item.arDesc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="pt-5">
          <p className="text-xs text-white/65">
            Plus de 10,000 voyageurs font confiance a MoroTrips pour vivre le Maroc intelligemment.
          </p>
        </div>
      </div>
    </div>
  );
}
