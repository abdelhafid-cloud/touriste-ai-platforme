"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type IconType = React.ComponentType<React.SVGProps<SVGSVGElement>>;

type InfoCardProps = {
  icon: IconType;
  title: string;
  description: string;
  meta?: string;
  index?: number;
  className?: string;
};

export function InfoCard({
  icon: Icon,
  title,
  description,
  meta,
  index = 0,
  className,
}: InfoCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.5, delay: 0.08 * index, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6, scale: 1.01 }}
      className={cn(
        "group rounded-3xl border border-[#d1d6e0] bg-white/86 p-6 shadow-[0_10px_40px_-24px_rgba(32,42,59,0.32)] backdrop-blur transition-colors duration-300 hover:border-[#9aa9bf]",
        className
      )}
    >
      <div className="mb-6 inline-flex rounded-2xl border border-[#d1d6e0] bg-[#ecf0f6] p-3 text-[#324867] transition-colors group-hover:bg-[#FF5A2A] group-hover:text-white">
        <Icon className="h-6 w-6" />
      </div>
      <h3 className="text-xl font-semibold tracking-tight text-[#202A3B]">{title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-[#324867] md:text-base">{description}</p>
      {meta ? <p className="mt-5 text-sm font-medium text-[#324867]/80">{meta}</p> : null}
    </motion.article>
  );
}
