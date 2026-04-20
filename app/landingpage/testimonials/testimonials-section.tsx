"use client";

import { Reveal } from "@/components/landing/reveal";
import { SectionShell } from "@/components/landing/section-shell";
import { SectionTitle } from "@/components/landing/section-title";
import { TestimonialCard } from "@/components/landing/testimonial-card";

const testimonials = [
  {
    quote:
      "En 3 minutes, l'IA m'a propose un circuit Marrakech - Ouarzazate - Merzouga parfait pour mon budget.",
    author: "Sara M.",
    role: "Voyageuse",
    company: "Casablanca",
  },
  {
    quote:
      "Je ne savais pas quoi choisir entre Agadir et Essaouira. MoroTrips m'a guide selon mes envies plage + surf.",
    author: "Youssef A.",
    role: "Touriste",
    company: "Rabat",
  },
  {
    quote:
      "Le plus utile: les recommandations IA pour les activites locales, avec un itineraire clair jour par jour.",
    author: "Nadia K.",
    role: "Voyageuse",
    company: "Fes",
  },
];

export function TestimonialsSection() {
  return (
    <SectionShell id="testimonials" className="bg-white/38">
      <Reveal>
        <SectionTitle
          label="Avis voyageurs | آراء المسافرين"
          title="Une experience qui simplifie le voyage au Maroc"
          arabicTitle="تجربة تبسط السفر داخل المغرب"
          description="Les voyageurs nous choisissent parce que les resultats sont clairs, rapides et vraiment adaptes a leurs envies."
        />
      </Reveal>
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {testimonials.map((testimonial, index) => (
          <TestimonialCard
            key={testimonial.author}
            index={index}
            quote={testimonial.quote}
            author={testimonial.author}
            role={testimonial.role}
            company={testimonial.company}
          />
        ))}
      </div>
    </SectionShell>
  );
}
