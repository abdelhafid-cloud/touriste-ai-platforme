"use client";

import { motion } from "framer-motion";

type TestimonialCardProps = {
  quote: string;
  author: string;
  role: string;
  company: string;
  index?: number;
};

export function TestimonialCard({
  quote,
  author,
  role,
  company,
  index = 0,
}: TestimonialCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.52, delay: index * 0.09, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -5 }}
      className="rounded-3xl border border-[#d1d6e0] bg-white/90 p-7 shadow-[0_16px_40px_-28px_rgba(32,42,59,0.45)]"
    >
      <p className="text-base leading-relaxed text-[#324867]">"{quote}"</p>
      <div className="mt-7 border-t border-[#e1e5ec] pt-4">
        <p className="text-sm font-semibold text-[#202A3B]">{author}</p>
        <p className="mt-1 text-sm text-[#324867]">
          {role} · {company}
        </p>
      </div>
    </motion.article>
  );
}
