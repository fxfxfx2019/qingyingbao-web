"use client";

import { motion } from "framer-motion";
import { TRUST } from "@/lib/content";

export function Trust() {
  return (
    <section className="section-pad">
      <div className="mx-auto max-w-5xl px-5 md:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {TRUST.map((t, i) => (
            <motion.div
              key={t.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: i * 0.05 }}
            >
              <div className="text-[17px] font-semibold tracking-tight text-[#1d1d1f]">
                {t.title}
              </div>
              <p className="mt-2 text-[14px] leading-6 text-[#6e6e73]">{t.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
