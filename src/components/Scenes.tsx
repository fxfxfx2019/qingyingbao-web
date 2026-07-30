"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SCENES } from "@/lib/content";
import { useLeadModal } from "./LeadModalContext";

const SCENE_MEDIA: Record<
  string,
  { main: string; side: string; tag: string }
> = {
  manage: {
    main: "/images/old-plate1.png",
    side: "/images/old-plate2.png",
    tag: "易管理 · 房态与经营",
  },
  acquire: {
    main: "/images/marketing.png",
    side: "/images/old-plate3.png",
    tag: "易获客 · 全渠道",
  },
  market: {
    main: "/images/old-plate4.png",
    side: "/images/old-channel.png",
    tag: "易营销 · 私域会员",
  },
  cost: {
    main: "/images/old-self.png",
    side: "/images/self-checkin.png",
    tag: "易降本 · 自助入住",
  },
  esports: {
    main: "/images/esports-monitor.png",
    side: "/images/old-plate1.png",
    tag: "电竞 · 硬件预警",
  },
};

export function Scenes() {
  const [active, setActive] = useState(0);
  const [focusPoint, setFocusPoint] = useState(0);
  const scene = SCENES[active];
  const media = SCENE_MEDIA[scene.id] || SCENE_MEDIA.manage;
  const { openLead, openConfig } = useLeadModal();
  const [imgFail, setImgFail] = useState<Record<string, boolean>>({});

  return (
    <section id="scenes" className="section-pad bg-[#f5f5f7]">
      <div className="mx-auto max-w-5xl px-5 md:px-6">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="section-label">核心场景</p>
            <h2 className="section-title">选场景，看卖点与实景</h2>
            <p className="section-sub mt-3">
              管理、获客、营销、降本，以及电竞硬件预警。
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => openConfig()}
              className="rounded-full border border-black/[0.08] bg-white px-4 py-2.5 text-sm font-medium text-[#1d1d1f] transition hover:bg-white/80"
            >
              配我的方案
            </button>
            <button
              type="button"
              onClick={() => openLead()}
              className="btn-primary-solid !py-2.5 !text-sm"
            >
              获取方案
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {SCENES.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => {
                setActive(i);
                setFocusPoint(0);
              }}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                i === active
                  ? "bg-[#0071e3] text-white shadow-sm"
                  : "bg-white text-[#6e6e73] hover:text-[#1d1d1f]"
              }`}
            >
              {s.title}
            </button>
          ))}
        </div>

        <div className="mt-6 grid gap-5 lg:grid-cols-[0.95fr_1.05fr]">
          <AnimatePresence mode="wait">
            <motion.div
              key={scene.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              className="rounded-[22px] bg-white p-6 shadow-[0_4px_24px_rgba(0,0,0,0.05)]"
            >
              <div className="text-[13px] font-medium text-[#0071e3]">
                {scene.title}
              </div>
              <h3 className="mt-2 text-[22px] font-semibold tracking-tight text-[#1d1d1f]">
                {scene.slogan}
              </h3>
              <ul className="mt-5 space-y-2">
                {scene.points.map((p, i) => (
                  <li key={p}>
                    <button
                      type="button"
                      onClick={() => setFocusPoint(i)}
                      className={`flex w-full items-start gap-3 rounded-2xl border px-4 py-3 text-left text-sm transition ${
                        focusPoint === i
                          ? "border-[#0071e3]/30 bg-[#f0f7ff] text-[#1d1d1f]"
                          : "border-transparent bg-[#f5f5f7] text-[#1d1d1f]/85 hover:bg-[#efefef]"
                      }`}
                    >
                      <span
                        className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full text-[10px] font-semibold ${
                          focusPoint === i
                            ? "bg-[#0071e3] text-white"
                            : "bg-white text-[#6e6e73] ring-1 ring-black/5"
                        }`}
                      >
                        {i + 1}
                      </span>
                      {p}
                    </button>
                  </li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <motion.div
              key={`${scene.id}-media`}
              initial={{ opacity: 0, scale: 0.99 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="grid gap-3"
            >
              {[media.main, media.side].map((src, idx) => (
                <div
                  key={src + idx}
                  className="relative overflow-hidden rounded-[20px] bg-white shadow-[0_4px_24px_rgba(0,0,0,0.05)]"
                >
                  {imgFail[src] ? (
                    <div className="flex h-44 items-center justify-center px-4 text-center text-sm text-[#86868b] md:h-52">
                      配图待补充：{src.replace("/images/", "")}
                    </div>
                  ) : (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={src}
                      alt={media.tag}
                      className={`w-full object-cover object-top ${
                        idx === 0 ? "h-52 md:h-60" : "h-40 md:h-44"
                      }`}
                      onError={() =>
                        setImgFail((f) => ({ ...f, [src]: true }))
                      }
                    />
                  )}
                  {idx === 0 && (
                    <div className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-medium text-[#1d1d1f] shadow-sm backdrop-blur">
                      {media.tag}
                    </div>
                  )}
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
