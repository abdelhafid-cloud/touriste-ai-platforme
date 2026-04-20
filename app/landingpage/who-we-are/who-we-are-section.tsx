"use client";

import { SwatchIcon, ChartBarSquareIcon, ShieldCheckIcon } from "@heroicons/react/24/outline";

import { InfoCard } from "@/components/landing/info-card";
import { Reveal } from "@/components/landing/reveal";
import { SectionShell } from "@/components/landing/section-shell";
import { SectionTitle } from "@/components/landing/section-title";

const cards = [
  {
    title: "Qui nous sommes | من نحن",
    description:
      "MoroTrips est une plateforme de tourisme marocain qui connecte voyageurs, activites et hebergements verifies dans tout le Maroc. | MoroTrips منصة سياحية مغربية تربط المسافرين بأنشطة وإقامات موثوقة في كل مناطق المغرب.",
    meta: "Plateforme 100% dediee au Maroc | منصة متخصصة في المغرب",
    icon: SwatchIcon,
  },
  {
    title: "Ce que nous faisons | ماذا نقدم",
    description:
      "Nous aidons chaque touriste a planifier son voyage: villes a visiter, riads, excursions, transports et experiences locales selon son budget. | نساعد كل سائح على تخطيط رحلته: المدن المناسبة والرياضات والأنشطة والتنقل حسب الميزانية.",
    meta: "Planification complete de sejour | تخطيط كامل للرحلة",
    icon: ChartBarSquareIcon,
  },
  {
    title: "Recherche intelligente par IA | بحث ذكي بالذكاء الاصطناعي",
    description:
      "Notre IA comprend vos preferences et propose en quelques secondes les meilleurs plans au Maroc: destinations, duree, activites et logements adaptes. | الذكاء الاصطناعي يفهم تفضيلاتك ويقترح بسرعة افضل الوجهات والبرامج المناسبة لك في المغرب.",
    meta: "Recommandations personnalisees en temps reel | توصيات مخصصة فورية",
    icon: ShieldCheckIcon,
  },
];

export function WhoWeAreSection() {
  return (
    <SectionShell id="who-we-are" className="bg-white/38">
      <Reveal>
        <SectionTitle
          label="Qui sommes-nous | من نحن"
          title="MoroTrips, votre plateforme pour voyager partout au Maroc"
          arabicTitle="MoroTrips منصتكم لاكتشاف المغرب من الشمال إلى الجنوب"
          description="Nous construisons une experience simple et moderne pour aider les touristes a trouver rapidement le meilleur plan de voyage au Maroc."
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
            meta={card.meta}
          />
        ))}
      </div>
    </SectionShell>
  );
}
