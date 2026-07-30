"use client";

import { motion } from "framer-motion";
import { SITE } from "@/lib/content";
import { useLeadModal } from "./LeadModalContext";
import { MiniPmsDemo } from "./MiniPmsDemo";

export function Hero() {
  const { openLead, openDemo, openConfig } = useLeadModal();

  return (
    <section id="top" className="mesh-hero relative overflow-hidden text-white">
      {/* 组合光球：缓慢浮动，打破纯蓝单调 */}
      <div className="pointer-events-none absolute -left-20 top-10 h-72 w-72 rounded-full bg-sky-300/30 blur-[80px] [animation:soft-float_8s_ease-in-out_infinite]" />
      <div className="pointer-events-none absolute right-0 top-24 h-64 w-64 rounded-full bg-teal-300/25 blur-[70px] [animation:soft-float_10s_ease-in-out_infinite_reverse]" />
      <div className="pointer-events-none absolute bottom-10 left-1/3 h-48 w-80 rounded-full bg-indigo-400/20 blur-[60px]" />

      <div className="relative mx-auto grid max-w-6xl gap-12 px-5 pb-20 pt-32 md:px-6 md:pb-24 md:pt-36 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[13px] font-medium tracking-wide text-white/85 backdrop-blur"
          >
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-sky-300" />
            酒店经营数字化
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.04 }}
            className="max-w-lg text-[2.5rem] font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.25rem]"
          >
            一部手机管全店
            <br />
            <span className="bg-gradient-to-r from-white via-sky-100 to-teal-100 bg-clip-text text-transparent">
              全渠道自动卖房
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className="mt-6 max-w-md text-[17px] font-normal leading-7 text-white/75"
          >
            {SITE.name} 覆盖云 PMS、全渠道直连、会员私域与自助入住，
            帮老板更好管店、更好卖房、更省人力。
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12 }}
            className="mt-9 flex flex-wrap gap-3"
          >
            <button type="button" onClick={() => openLead()} className="btn-primary">
              获取专属方案
            </button>
            <button type="button" onClick={() => openDemo()} className="btn-ghost">
              在线体验
            </button>
            <button
              type="button"
              onClick={() => openConfig()}
              className="btn-ghost bg-transparent"
            >
              30 秒配方案
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16 }}
            className="mt-12 flex flex-wrap gap-x-8 gap-y-4 border-t border-white/15 pt-8"
          >
            {SITE.stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + i * 0.05 }}
                className="group"
              >
                <div className="text-[22px] font-semibold tracking-tight text-white transition group-hover:text-sky-100">
                  {s.value}
                </div>
                <div className="mt-0.5 text-[12px] font-medium text-white/55">
                  {s.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.1, duration: 0.55 }}
          className="relative z-10"
        >
          <div className="pointer-events-none absolute -inset-5 rounded-[28px] bg-gradient-to-br from-sky-300/30 via-transparent to-teal-300/25 blur-2xl" />
          <div className="relative z-10 overflow-hidden rounded-[22px] ring-product">
            <MiniPmsDemo />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
