"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRightIcon,
  Bars3Icon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import { useEffect, useState } from "react";

import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth";
import { HeroSection } from "@/app/landingpage/hero/hero-section";
import { WhoWeAreSection } from "@/app/landingpage/who-we-are/who-we-are-section";
import { WhatWeDoSection } from "@/app/landingpage/what-we-do/what-we-do-section";
import { OurObjectiveSection } from "@/app/landingpage/our-objective/our-objective-section";
import { AiAssistantSection } from "@/app/landingpage/ai-assistant/ai-assistant-section";
import { TestimonialsSection } from "@/app/landingpage/testimonials/testimonials-section";
import { CtaSection } from "@/app/landingpage/cta/cta-section";

const navItems = [
  { name: "Qui sommes-nous", arName: "من نحن", href: "who-we-are" },
  { name: "Ce que nous faisons", arName: "ماذا نقدم", href: "what-we-do" },
  { name: "Notre objectif", arName: "هدفنا", href: "our-objective" },
  { name: "IA", arName: "الذكاء الاصطناعي", href: "ai-assistant" },
  { name: "Avis", arName: "آراء", href: "testimonials" },
  { name: "Contact", arName: "تواصل", href: "cta" },
];

const sectionOrder = [
  "hero",
  "who-we-are",
  "what-we-do",
  "our-objective",
  "ai-assistant",
  "testimonials",
  "cta",
];

export default function Home() {
  const { isAuthenticated } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sections = sectionOrder
      .map((id) => document.getElementById(id))
      .filter((node): node is HTMLElement => node !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (!visible.length) {
          return;
        }

        setActiveSection(visible[0].target.id);
      },
      {
        threshold: [0.2, 0.35, 0.5, 0.65],
        rootMargin: "-35% 0px -50% 0px",
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const handleNavClick = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (!section) {
      return;
    }

    section.scrollIntoView({ behavior: "smooth", block: "start" });
    setMobileMenuOpen(false);
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[radial-gradient(1100px_460px_at_15%_-12%,rgba(50,72,103,0.24),transparent_56%),radial-gradient(900px_420px_at_88%_-6%,rgba(32,42,59,0.22),transparent_58%),linear-gradient(180deg,#efeff2_0%,#f7f7f8_48%,#ececef_100%)] text-[#202A3B]">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-64 bg-[linear-gradient(110deg,rgba(255,255,255,0.84),rgba(230,233,239,0.72),rgba(215,215,219,0.75))]" />

      <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 md:px-8">
        <div
          className={`mx-auto flex h-16 w-full max-w-6xl items-center justify-between rounded-full border px-4 md:px-6 ${
            isScrolled
              ? "border-white/50 bg-white/72 shadow-[0_16px_45px_-26px_rgba(32,42,59,0.42)] backdrop-blur-xl"
              : "border-[#D7D7DB]/90 bg-white/58 backdrop-blur-lg"
          } transition-all duration-300`}
        >
          <Link href="/" className="group inline-flex items-center gap-2">
            <div className="inline-flex h-8 w-8 items-center justify-center rounded-xl text-white transition-transform duration-300 group-hover:rotate-6">
              <Logo className="h-5 w-5" />
            </div>
            <span className="text-sm font-semibold tracking-wide text-[#202A3B]">
              MoroTrips
            </span>
          </Link>

          <nav className="hidden items-center gap-2 md:flex">
            {navItems.map((item) => (
              <button
                key={item.name}
                type="button"
                onClick={() => handleNavClick(item.href)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-all duration-300 ${
                  activeSection === item.href
                    ? "bg-[#FF5A2A] text-white shadow-sm"
                    : "text-[#324867] hover:bg-white/85 hover:text-[#202A3B]"
                }`}
              >
                {item.name}
              </button>
            ))}
          </nav>

          <div className="hidden items-center gap-2 md:flex">
            {isAuthenticated ? (
              <Button
                href="/dashboard"
                variant="outline"
                size="sm"
                className="border-[#324867]/35 bg-white/70 text-[#324867] hover:bg-[#324867]/10"
              >
                Dashboard
              </Button>
            ) : (
              <Button
                href="/login"
                size="sm"
                className="group bg-[#FF5A2A] text-white hover:bg-[#e54d20]"
              >
                Start Free
                <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Button>
            )}
          </div>

          <button
            className="inline-flex rounded-full p-2 text-[#324867] transition-colors hover:bg-white/75 md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <XMarkIcon className="h-5 w-5" />
            ) : (
              <Bars3Icon className="h-5 w-5" />
            )}
          </button>
        </div>

        <AnimatePresence>
          {mobileMenuOpen ? (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: "easeOut" }}
              className="mx-auto mt-2 w-full max-w-6xl rounded-3xl border border-white/60 bg-white/88 p-3 shadow-[0_18px_40px_-30px_rgba(32,42,59,0.55)] backdrop-blur-xl md:hidden"
            >
              <nav className="flex flex-col gap-2">
                {navItems.map((item) => (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => handleNavClick(item.href)}
                    className={`rounded-2xl px-4 py-3 text-left text-sm font-medium transition-colors ${
                      activeSection === item.href
                        ? "bg-[#FF5A2A] text-white"
                        : "text-[#324867] hover:bg-[#dfe4ec]"
                    }`}
                  >
                    {item.name}
                  </button>
                ))}
                {isAuthenticated ? (
                  <Button
                    href="/dashboard"
                    className="mt-1 w-full bg-[#202A3B] text-white hover:bg-[#161f2c]"
                  >
                    Dashboard
                  </Button>
                ) : (
                  <Button
                    href="/login"
                    className="mt-1 w-full bg-[#FF5A2A] text-white hover:bg-[#e54d20]"
                  >
                    Start Free
                  </Button>
                )}
              </nav>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </header>

      <main className="relative z-10 pt-24 md:pt-28">
        <HeroSection onNavigate={handleNavClick} />
        <WhoWeAreSection />
        <WhatWeDoSection />
        <OurObjectiveSection />
        <AiAssistantSection />
        <TestimonialsSection />
        <CtaSection onNavigateHome={() => handleNavClick("hero")} />
      </main>

      <footer className="border-t border-[#c9cfda]/80 bg-white/60 py-8 backdrop-blur">
        <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-4 px-5 text-center md:flex-row md:px-8 md:text-left">
          <p className="text-sm text-[#324867]">
            © {new Date().getFullYear()} MoroTrips. Le guide intelligent pour votre voyage au Maroc.
          </p>
          <p dir="rtl" lang="ar" className="font-arabic-heading text-sm text-[#324867]">
            MoroTrips © {new Date().getFullYear()} الدليل الذكي لاختيار افضل تجربة سياحية في المغرب.
          </p>
          <div className="flex items-center gap-4 text-sm text-[#324867]/85">
              {navItems.map((item) => (
              <button
                type="button"
                key={item.name}
                onClick={() => handleNavClick(item.href)}
                className="transition-colors hover:text-[#FF5A2A]"
              >
                {item.name} / <span className="font-arabic-heading" dir="rtl" lang="ar">{item.arName}</span>
              </button>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
