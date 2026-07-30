"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLeadModal } from "./LeadModalContext";

const SLOTS = [
  {
    id: "self-checkin",
    title: "自助入住",
    desc: "扫码 / 刷脸 / 自助机（视频位，可替换真实 mp4）",
    poster: "/images/self-checkin.png",
    beats: ["扫码身份核验", "公安自动上传", "手机一键开门"],
  },
  {
    id: "marketing",
    title: "全平台营销",
    desc: "渠道直连与私域会员（视频位，可替换真实 mp4）",
    poster: "/images/marketing.png",
    beats: ["全渠道价库同步", "会员复购提升", "新媒体团购接入"],
  },
  {
    id: "pms",
    title: "房态前台",
    desc: "房态与前台办理示意",
    poster: "/images/old-plate1.png",
    beats: ["颜色房态", "一键办理", "手机管店"],
  },
] as const;

export function VideoShowcase() {
  const [active, setActive] = useState(0);
  const [beat, setBeat] = useState(0);
  const slot = SLOTS[active];
  const { openLead } = useLeadModal();

  return (
    <section className="mx-auto max-w-6xl px-4 py-14 md:px-6">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div className="max-w-2xl">
          <div className="chip mb-2 bg-violet-50 text-violet-700">视频 / 动图位</div>
          <h2 className="section-title">点左侧切换，点步骤高亮</h2>
          <p className="section-sub mt-2">
            目前是可交互封面位。你提供 mp4 后可直接嵌入。
          </p>
        </div>
        <button type="button" onClick={() => openLead()} className="btn-primary !py-2.5 !text-sm">
          获取方案
        </button>
      </div>

      <div className="grid gap-4 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="space-y-2">
          {SLOTS.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => {
                setActive(i);
                setBeat(0);
              }}
              className={`w-full rounded-2xl border p-4 text-left transition ${
                i === active
                  ? "border-violet-500 bg-violet-50 shadow-md"
                  : "border-slate-200 bg-white hover:border-violet-200"
              }`}
            >
              <div className="font-bold text-slate-900">{s.title}</div>
              <div className="mt-1 text-sm text-slate-500">{s.desc}</div>
            </button>
          ))}
        </div>

        <div className="overflow-hidden rounded-[1.5rem] border border-slate-200 bg-slate-900 shadow-xl">
          <div className="relative aspect-[16/10]">
            <AnimatePresence mode="wait">
              <motion.img
                key={slot.poster}
                src={slot.poster}
                alt={slot.title}
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.85 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 h-full w-full object-cover object-top"
              />
            </AnimatePresence>
            <div className="absolute inset-0 flex items-center justify-center bg-slate-950/30">
              <div className="rounded-full border border-white/30 bg-white/15 px-5 py-2.5 text-sm font-bold text-white backdrop-blur">
                ▶ {slot.title} · 步骤 {beat + 1}/{slot.beats.length}
              </div>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 bg-white p-3">
            {slot.beats.map((b, i) => (
              <button
                key={b}
                type="button"
                onClick={() => setBeat(i)}
                className={`rounded-full px-3 py-1.5 text-xs font-bold ${
                  beat === i
                    ? "bg-violet-600 text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {i + 1}. {b}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
