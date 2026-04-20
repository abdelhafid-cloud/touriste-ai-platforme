"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronLeft, LogOut } from "lucide-react";

import { useAuth } from "@/lib/auth";
import { LoginForm } from "@/components/auth/login-form";
import { LoginBrandingSection } from "@/components/auth/login-branding-section";

export default function LoginPage() {
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();

  const handleSubmit = async (formData: FormData) => {
    setIsLoading(true);

    const email = formData.get("email") as string;
    const firstName = (formData.get("firstName") as string) || "Guest";
    const lastName = (formData.get("lastName") as string) || "";

    await new Promise((resolve) => setTimeout(resolve, 850));
    login({ email, firstName, lastName });
    setIsLoading(false);
  };

  const handleSocialLogin = async (provider: string) => {
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 650));

    const mappedNames = {
      google: { firstName: "Voyageur", lastName: "Google" },
      github: { firstName: "Voyageur", lastName: "GitHub" },
    } as const;

    const selected = mappedNames[provider as keyof typeof mappedNames] ?? {
      firstName: "Voyageur",
      lastName: "Social",
    };

    login({
      email: `${provider}@trips.tour`,
      firstName: selected.firstName,
      lastName: selected.lastName,
    });

    setIsLoading(false);
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[radial-gradient(960px_360px_at_16%_-9%,rgba(50,72,103,0.24),transparent_58%),radial-gradient(860px_360px_at_96%_0%,rgba(255,90,42,0.16),transparent_62%),linear-gradient(180deg,#efeff2_0%,#f7f7f8_48%,#ececef_100%)] px-4 py-8 sm:px-6 lg:px-8">
      <div className="pointer-events-none absolute left-0 top-24 h-60 w-60 rounded-full bg-[#324867]/15 blur-3xl" />
      <div className="pointer-events-none absolute bottom-16 right-0 h-72 w-72 rounded-full bg-[#FF5A2A]/20 blur-3xl" />

      <div className="relative mx-auto flex w-full max-w-6xl items-center">
        <Link
          href="/"
          className="inline-flex items-center gap-3 rounded-full border border-white/55 bg-white/72 px-4 py-2 text-sm font-medium text-[#324867] backdrop-blur-lg transition-all duration-300 hover:-translate-y-0.5 hover:border-white hover:bg-white"
        >
          <ChevronLeft className="h-4 w-4" />
          Retour a l&apos;accueil
        </Link>
      </div>

      <main className="relative mx-auto mt-8 w-full max-w-6xl">
        <div className="grid overflow-hidden rounded-[2rem] border border-white/60 bg-white/40 shadow-[0_28px_80px_-38px_rgba(32,42,59,0.58)] backdrop-blur-xl lg:grid-cols-[1.05fr_0.95fr]">
          <LoginBrandingSection />

          <section className="relative px-5 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-12">
            <div className="absolute -left-14 top-10 h-36 w-36 rounded-full bg-[#324867]/10 blur-2xl" />
            <div className="absolute -bottom-10 right-0 h-28 w-28 rounded-full bg-[#FF5A2A]/10 blur-2xl" />

            <div className="relative mx-auto w-full max-w-xl animate-in fade-in zoom-in-95 duration-700">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#c7cfdb]/65 bg-white/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#324867]">
                <LogOut className="h-3.5 w-3.5" />
                Acces Voyageur Premium
              </div>

              <h1 className="mt-5 font-heading text-3xl font-semibold leading-tight text-[#202A3B] sm:text-4xl">
                Votre prochain voyage au Maroc commence ici.
              </h1>
              <p className="mt-2 text-sm leading-relaxed text-[#324867] sm:text-base">
                Connectez-vous pour retrouver vos itineraires personnalises, vos recommandations IA et vos experiences exclusives.
              </p>
              <p
                dir="rtl"
                lang="ar"
                className="mt-4 font-arabic-heading text-xl font-semibold leading-relaxed text-[#324867] sm:text-2xl"
              >
                سجل دخولك لتبدأ تجربة سياحية ذكية، راقية، ومصممة خصيصا لك.
              </p>

              <div className="mt-8 rounded-3xl border border-[#c7cfdb]/55 bg-white/78 p-5 shadow-[0_20px_48px_-32px_rgba(32,42,59,0.52)] sm:p-6">
                <LoginForm
                  mode={mode}
                  isLoading={isLoading}
                  onSubmit={handleSubmit}
                  onSocialLogin={handleSocialLogin}
                  onModeChange={setMode}
                />
              </div>

              <p className="mt-5 text-center text-xs text-[#5a6c70]">
                En continuant, vous acceptez nos conditions d&apos;utilisation et notre politique de confidentialite.
              </p>
            </div>
          </section>
        </div>
      </main>

      <div className="relative mx-auto mt-6 w-full max-w-6xl text-center text-xs text-[#324867] sm:text-sm">
        <p>
          MoroTrips vous aide a decouvrir le Maroc avec des recommandations intelligentes et une experience digitale elegante.
        </p>
        <p dir="rtl" lang="ar" className="mt-2 font-arabic-heading text-sm text-[#324867]">
          MoroTrips يرافقك لاكتشاف المغرب عبر توصيات ذكية وتجربة رقمية فاخرة.
        </p>
      </div>
    </div>
  );
}
