"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SHOWCASE_MODULES } from "@/lib/content";
import { useLeadModal } from "./LeadModalContext";

/**
 * 系统能力：模块切换有滑动指示；子能力可点选，右侧图与说明联动。
 */
export function ProductShowcase() {
  const [active, setActive] = useState(0);
  const [focusChild, setFocusChild] = useState(0);
  const mod = SHOWCASE_MODULES[active];
  const { openLead, openDemo } = useLeadModal();
  const child = mod.children[focusChild] || mod.children[0];

  return (
    <section className="section-pad mx-auto max-w-5xl px-5 md:px-6">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-xl">
          <p className="section-label">系统能力</p>
          <h2 className="section-title">点模块，看包含什么</h2>
          <p className="section-sub mt-3">
            切换模块，点选子能力，右侧实景同步变化。
          </p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => openDemo()}
            className="rounded-full border border-black/[0.08] bg-white px-4 py-2.5 text-sm font-medium text-[#1d1d1f] transition hover:bg-[#f5f5f7]"
          >
            打开系统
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

      {/* 模块 Tab：滑动指示条 */}
      <div className="relative flex flex-wrap gap-1.5 rounded-2xl border border-black/[0.05] bg-white/70 p-1.5 shadow-sm backdrop-blur">
        {SHOWCASE_MODULES.map((t, i) => {
          const on = i === active;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                setActive(i);
                setFocusChild(0);
              }}
              className={`relative rounded-xl px-4 py-2.5 text-sm font-bold transition ${
                on ? "text-white" : "text-[#4a5d7a] hover:bg-black/[0.03] hover:text-[#1a2744]"
              }`}
            >
              {on && (
                <motion.span
                  layoutId="showcase-tab-pill"
                  className="absolute inset-0 rounded-xl bg-[#0071e3] shadow-md"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              <span className="relative z-[1]">{t.label}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-5 overflow-hidden rounded-[1.35rem] border border-black/[0.06] bg-white shadow-[0_16px_48px_rgba(17,19,24,0.08)]">
        <div className="grid lg:grid-cols-[0.95fr_1.05fr]">
          {/* 左：文案 + 可点选子能力 */}
          <div className="border-b border-black/[0.05] p-6 lg:border-b-0 lg:border-r">
            <AnimatePresence mode="wait">
              <motion.div
                key={mod.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
              >
                <div className="text-xs font-bold tracking-[0.14em] text-[#0071e3]">
                  {mod.label}
                </div>
                <h3 className="mt-1.5 text-2xl font-semibold tracking-tight text-[#1a2744]">
                  {mod.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#4a5d7a]">{mod.desc}</p>

                <div className="mt-5">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-xs font-bold text-[#7a8ba3]">
                      本模块包含 · 点选查看
                    </span>
                    <span className="text-[11px] font-semibold text-[#0071e3]">
                      {focusChild + 1}/{mod.children.length}
                    </span>
                  </div>
                  <ul className="space-y-1.5">
                    {mod.children.map((c, i) => {
                      const on = i === focusChild;
                      return (
                        <li key={c}>
                          <button
                            type="button"
                            onClick={() => setFocusChild(i)}
                            className={`group flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-sm font-semibold transition ${
                              on
                                ? "bg-[#0071e3] text-white shadow-md"
                                : "bg-[#f0f7ff] text-[#3d4148] hover:bg-[#e0edff]"
                            }`}
                          >
                            <span
                              className={`grid h-5 w-5 shrink-0 place-items-center rounded-full text-[10px] font-black ${
                                on
                                  ? "bg-[#0071e3] text-[#ffffff]"
                                  : "bg-white text-[#7a8ba3] ring-1 ring-black/5"
                              }`}
                            >
                              {i + 1}
                            </span>
                            <span className="min-w-0 flex-1">{c}</span>
                            <span
                              className={`text-xs transition ${
                                on
                                  ? "text-[#e8f4ff] opacity-100"
                                  : "text-[#0071e3] opacity-0 group-hover:opacity-100"
                              }`}
                            >
                              查看
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={child}
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0 }}
                    className="mt-4 overflow-hidden rounded-xl border border-[#0071e3]/25 bg-[#eff6ff] px-3.5 py-3"
                  >
                    <div className="text-[11px] font-bold text-[#0071e3]">
                      当前关注
                    </div>
                    <div className="mt-0.5 text-sm font-bold text-[#1a2744]">
                      {child}
                    </div>
                    <p className="mt-1 text-xs leading-5 text-[#4a5d7a]">
                      在右侧实景中对应查看 · 正式系统内可直接操作该能力
                    </p>
                  </motion.div>
                </AnimatePresence>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* 右：实景图联动 */}
          <div className="relative min-h-[320px] overflow-hidden bg-gradient-to-br from-[#eef4fb] to-[#dbeafe]">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${mod.id}-${focusChild}`}
                initial={{ opacity: 0, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.99 }}
                transition={{ duration: 0.35 }}
                className="absolute inset-0 flex items-center justify-center p-4"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={mod.image}
                  alt={`${mod.title} · ${child}`}
                  className="max-h-full max-w-full rounded-xl object-contain shadow-[0_20px_50px_rgba(17,19,24,0.15)] ring-1 ring-black/5"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = "none";
                  }}
                />
              </motion.div>
            </AnimatePresence>

            <div className="pointer-events-none absolute left-4 top-4 rounded-full bg-[#0071e3]/85 px-3 py-1.5 text-[11px] font-bold text-white backdrop-blur">
              {mod.label} · {child}
            </div>

            <div className="absolute bottom-4 left-4 right-4 flex gap-2">
              <button
                type="button"
                onClick={() =>
                  setFocusChild((n) =>
                    n <= 0 ? mod.children.length - 1 : n - 1
                  )
                }
                className="rounded-full border border-black/10 bg-white/90 px-3 py-1.5 text-xs font-bold text-[#1a2744] shadow-sm backdrop-blur transition hover:bg-white active:scale-95"
              >
                上一项
              </button>
              <button
                type="button"
                onClick={() =>
                  setFocusChild((n) => (n + 1) % mod.children.length)
                }
                className="rounded-full border border-black/10 bg-white/90 px-3 py-1.5 text-xs font-bold text-[#1a2744] shadow-sm backdrop-blur transition hover:bg-white active:scale-95"
              >
                下一项
              </button>
              <button
                type="button"
                onClick={() => openLead()}
                className="ml-auto rounded-full bg-[#0071e3] px-3.5 py-1.5 text-xs font-bold text-[#ffffff] shadow-sm transition hover:brightness-105 active:scale-95"
              >
                咨询此能力
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
