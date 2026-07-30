"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";

type RoomStatus = "vacant" | "occ" | "dirty" | "arriving" | "leaving";

type Room = {
  no: string;
  type: string;
  status: RoomStatus;
};

const STATUS_META: Record<
  RoomStatus,
  { label: string; className: string }
> = {
  vacant: { label: "空净", className: "bg-emerald-400/90 text-emerald-950" },
  occ: { label: "在住", className: "bg-blue-500/90 text-white" },
  dirty: { label: "脏房", className: "bg-amber-400/90 text-amber-950" },
  arriving: { label: "预抵", className: "bg-violet-500/90 text-white" },
  leaving: { label: "预离", className: "bg-rose-400/90 text-rose-950" },
};

const SEED: Room[] = [
  { no: "801", type: "大床", status: "occ" },
  { no: "802", type: "双床", status: "vacant" },
  { no: "803", type: "大床", status: "arriving" },
  { no: "804", type: "套房", status: "dirty" },
  { no: "805", type: "双床", status: "occ" },
  { no: "806", type: "大床", status: "leaving" },
  { no: "807", type: "双床", status: "vacant" },
  { no: "808", type: "大床", status: "occ" },
  { no: "809", type: "家庭", status: "arriving" },
  { no: "810", type: "双床", status: "vacant" },
  { no: "811", type: "大床", status: "dirty" },
  { no: "812", type: "套房", status: "occ" },
];

/**
 * 交互式房态预览：模拟演示系统里「一眼看懂店」的感觉，
 * 让访客在官网上就点得起来，而不是只看静态文案。
 */
export function PmsPreview() {
  const [rooms, setRooms] = useState(SEED);
  const [selected, setSelected] = useState<string | null>("803");
  const [tick, setTick] = useState(0);
  const [filter, setFilter] = useState<"all" | RoomStatus>("all");

  useEffect(() => {
    const t = setInterval(() => {
      setTick((n) => n + 1);
      setRooms((prev) => {
        const next = [...prev];
        const i = Math.floor(Math.random() * next.length);
        const cycle: RoomStatus[] = [
          "vacant",
          "arriving",
          "occ",
          "leaving",
          "dirty",
          "vacant",
        ];
        const cur = next[i].status;
        const idx = cycle.indexOf(cur);
        next[i] = { ...next[i], status: cycle[(idx + 1) % cycle.length] };
        return next;
      });
    }, 3200);
    return () => clearInterval(t);
  }, []);

  const stats = useMemo(() => {
    const total = rooms.length;
    const occ = rooms.filter((r) => r.status === "occ" || r.status === "leaving")
      .length;
    const vacant = rooms.filter((r) => r.status === "vacant").length;
    const dirty = rooms.filter((r) => r.status === "dirty").length;
    return {
      rate: Math.round((occ / total) * 100),
      vacant,
      dirty,
      channel: 12 + (tick % 5),
    };
  }, [rooms, tick]);

  const visible =
    filter === "all" ? rooms : rooms.filter((r) => r.status === filter);
  const current = rooms.find((r) => r.no === selected) || rooms[0];

  return (
    <div className="overflow-hidden rounded-[1.75rem] border border-white/15 bg-slate-950/80 shadow-2xl shadow-blue-950/50 backdrop-blur">
      <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-[#1c2430] px-3 py-2.5">
        <div className="flex min-w-0 items-center gap-3">
          <div className="shrink-0 text-xs font-black text-white">轻赢宝</div>
          <div className="hidden items-center gap-1 text-[11px] text-white/55 sm:flex">
            {["首页", "房态", "订单", "客户", "财务", "报表"].map((n, i) => (
              <span
                key={n}
                className={`rounded px-1.5 py-0.5 ${
                  i === 1 ? "bg-white/15 font-bold text-white" : ""
                }`}
              >
                {n}
              </span>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] text-white/80">
            测试酒店
          </span>
          <span className="rounded-full bg-emerald-400/15 px-2 py-0.5 text-[10px] font-bold text-emerald-300">
            ● 模拟
          </span>
        </div>
      </div>
      <div className="flex flex-wrap gap-1.5 border-b border-white/10 px-3 py-2">
        {["散客预订", "长包房", "团队预订", "现付账"].map((a) => (
          <span
            key={a}
            className="rounded-md bg-white/10 px-2 py-1 text-[10px] font-semibold text-white/85"
          >
            {a}
          </span>
        ))}
      </div>

      <div className="grid grid-cols-4 gap-2 border-b border-white/10 px-4 py-3">
        {[
          { k: "出租率", v: `${stats.rate}%` },
          { k: "空净", v: String(stats.vacant) },
          { k: "脏房", v: String(stats.dirty) },
          { k: "渠道单", v: String(stats.channel) },
        ].map((s) => (
          <div key={s.k} className="rounded-xl bg-white/5 px-2 py-2 text-center">
            <div className="text-lg font-black text-white">{s.v}</div>
            <div className="text-[10px] text-white/50">{s.k}</div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-1.5 px-4 pt-3">
        {(
          [
            ["all", "全部"],
            ["vacant", "空净"],
            ["occ", "在住"],
            ["arriving", "预抵"],
            ["dirty", "脏房"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setFilter(id)}
            className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${
              filter === id
                ? "bg-white text-slate-900"
                : "bg-white/10 text-white/70 hover:bg-white/15"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-2 p-4 sm:grid-cols-4">
        {visible.map((room) => {
          const meta = STATUS_META[room.status];
          const on = selected === room.no;
          return (
            <motion.button
              key={room.no}
              type="button"
              layout
              onClick={() => setSelected(room.no)}
              whileTap={{ scale: 0.96 }}
              className={`rounded-xl p-2.5 text-left transition ${meta.className} ${
                on ? "ring-2 ring-white ring-offset-2 ring-offset-slate-950" : ""
              }`}
            >
              <div className="text-sm font-black">{room.no}</div>
              <div className="mt-0.5 text-[10px] opacity-80">
                {room.type} · {meta.label}
              </div>
            </motion.button>
          );
        })}
      </div>

      <div className="border-t border-white/10 bg-black/30 px-4 py-3">
        <div className="text-xs text-white/50">当前选中房间</div>
        <div className="mt-1 flex items-center justify-between gap-3">
          <div>
            <div className="text-base font-extrabold text-white">
              {current.no} · {current.type}
            </div>
            <div className="text-xs text-cyan-200/90">
              状态：{STATUS_META[current.status].label} · 可办理入住/换房/查账
            </div>
          </div>
          <div className="flex gap-1.5">
            {["入住", "退房", "制卡"].map((a) => (
              <span
                key={a}
                className="rounded-lg bg-white/10 px-2 py-1 text-[11px] font-semibold text-white/85"
              >
                {a}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
