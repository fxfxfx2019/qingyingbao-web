"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLeadModal } from "./LeadModalContext";

type TabId =
  | "home"
  | "room"
  | "order"
  | "channel"
  | "comment"
  | "hardware"
  | "report";

const TABS: { id: TabId; label: string }[] = [
  { id: "home", label: "首页" },
  { id: "room", label: "房态" },
  { id: "order", label: "订单" },
  { id: "channel", label: "渠道" },
  { id: "comment", label: "评论" },
  { id: "hardware", label: "硬件" },
  { id: "report", label: "报表" },
];

type RoomStatus = "vacant" | "occ" | "dirty" | "arriving" | "leaving" | "hold";

type Room = {
  no: string;
  type: string;
  guest?: string;
  nights?: number;
  channel?: string;
  status: RoomStatus;
  /** 续住：右上角显示「续」 */
  extend?: boolean;
};

/** 色值参考真机：空净蓝 / 在住绿 */
const STATUS: Record<
  RoomStatus,
  { label: string; bg: string; text: string }
> = {
  vacant: { label: "空净", bg: "bg-[#1f6aff]", text: "text-white" },
  occ: { label: "在住", bg: "bg-[#09b36e]", text: "text-white" },
  dirty: { label: "脏房", bg: "bg-[#9aa3af]", text: "text-white" },
  arriving: { label: "预抵", bg: "bg-[#0f9f8a]", text: "text-white" },
  leaving: { label: "预离", bg: "bg-[#e8943a]", text: "text-white" },
  hold: { label: "停用", bg: "bg-[#6b7280]", text: "text-white" },
};

/**
 * 右上角状态角标（对齐真机习惯）
 * 住 / 续 / 离 / 预抵 / 脏 / 停
 */
function cornerTag(room: Room): string | null {
  if (room.status === "leaving") return "离";
  if (room.status === "arriving") return "预抵";
  if (room.status === "dirty") return "脏";
  if (room.status === "hold") return "停";
  if (room.status === "occ") return room.extend ? "续" : "住";
  return null;
}

const INIT_ROOMS: Room[] = [
  { no: "801", type: "高级大床", guest: "张三", nights: 2, channel: "美团直连", status: "occ" },
  { no: "802", type: "高级大床", guest: "李四", nights: 1, channel: "携程直连", status: "occ", extend: true },
  { no: "803", type: "标准双床", status: "vacant" },
  { no: "805", type: "高级大床", guest: "王五", nights: 2, channel: "抖音直连", status: "leaving" },
  { no: "806", type: "高级大床", guest: "赵六", nights: 1, channel: "轻住直营", status: "occ" },
  { no: "807", type: "套房", status: "vacant" },
  { no: "808", type: "高级大床", guest: "钱七", nights: 3, channel: "美团直连", status: "occ", extend: true },
  { no: "809", type: "高级大床", status: "vacant" },
  { no: "810", type: "影音大床", guest: "孙八", nights: 1, channel: "携程直连", status: "occ" },
  { no: "811", type: "高级大床", guest: "周九", nights: 1, channel: "飞猪直连", status: "arriving" },
  { no: "812", type: "套房", status: "dirty" },
  { no: "815", type: "高级大床", guest: "吴十", nights: 1, channel: "门店", status: "occ" },
  { no: "816", type: "标准双床", status: "vacant" },
  { no: "818", type: "高级大床", guest: "郑一", nights: 2, channel: "美团直连", status: "occ", extend: true },
  { no: "819", type: "高级大床", status: "hold" },
  { no: "820", type: "高级大床", guest: "陈二", nights: 1, channel: "抖音直连", status: "leaving" },
  { no: "821", type: "套房", guest: "林三", nights: 1, channel: "轻住直营", status: "occ" },
  { no: "822", type: "标准双床", status: "vacant" },
  { no: "825", type: "高级大床", status: "dirty" },
  { no: "826", type: "套房", guest: "黄四", nights: 1, channel: "美团直连", status: "arriving" },
  { no: "827", type: "高级大床", status: "vacant" },
  { no: "828", type: "标准双床", guest: "何五", nights: 1, channel: "飞猪直连", status: "occ" },
  { no: "829", type: "高级大床", status: "vacant" },
  { no: "830", type: "影音大床", guest: "罗六", nights: 2, channel: "美团直连", status: "occ" },
];

const HOT_EVENTS = [
  { city: "长沙", title: "体育中心演唱会", when: "8 天后", tip: "周边酒店需求升温，可提前调价" },
  { city: "长沙", title: "红星会展活动", when: "16 天后", tip: "建议关注团房与协议单位询价" },
  { city: "长沙", title: "马拉松赛事", when: "27 天后", tip: "预抵可能集中，留意排房与早餐" },
  { city: "本地", title: "周末商圈夜市高峰", when: "本周六", tip: "可准备短住/钟点产品" },
];

const ORDERS = [
  { id: "O-2101", guest: "张三", channel: "美团", room: "801", price: 268, st: "已入住", arrive: "07-30", leave: "08-01" },
  { id: "O-2102", guest: "李四", channel: "携程", room: "811", price: 298, st: "预抵", arrive: "07-30", leave: "07-31" },
  { id: "O-2103", guest: "王五", channel: "抖音", room: "805", price: 188, st: "已入住", arrive: "07-28", leave: "07-31" },
  { id: "O-2104", guest: "赵六", channel: "门店", room: "820", price: 220, st: "预离", arrive: "07-29", leave: "07-30" },
  { id: "O-2105", guest: "钱七", channel: "飞猪", room: "808", price: 256, st: "已入住", arrive: "07-30", leave: "07-31" },
  { id: "O-2106", guest: "孙八", channel: "轻住直营", room: "821", price: 388, st: "待确认", arrive: "07-30", leave: "08-01" },
];

const COMMENTS = [
  { platform: "美团", score: 5, user: "旅*友", room: "大床房", time: "05-19", text: "房间干净，前台响应快，位置方便，会再来。" },
  { platform: "携程", score: 5, user: "A*i", room: "套房", time: "05-18", text: "设施新，隔音不错，适合出差。" },
  { platform: "抖音", score: 4, user: "小*红", room: "双床房", time: "05-17", text: "性价比高，电梯高峰稍等。" },
  { platform: "飞猪", score: 5, user: "K*n", room: "大床房", time: "05-16", text: "自助入住顺畅，整体满意。" },
];

const CHANNELS = [
  { name: "美团直连", short: "美", sync: "正常", orders: 42, tone: "bg-[#ffc300]", text: "text-[#1a1a1a]" },
  { name: "携程直连", short: "携", sync: "正常", orders: 31, tone: "bg-[#2577e3]", text: "text-white" },
  { name: "飞猪直连", short: "飞", sync: "正常", orders: 18, tone: "bg-[#ff6a00]", text: "text-white" },
  { name: "抖音直连", short: "抖", sync: "延迟 2m", orders: 26, tone: "bg-[#161823]", text: "text-white" },
  { name: "京东直连", short: "京", sync: "正常", orders: 9, tone: "bg-[#e1251b]", text: "text-white" },
  { name: "轻住直营", short: "轻", sync: "正常", orders: 15, tone: "bg-[#14b8a6]", text: "text-white" },
];

const PLATFORM_ICON: Record<string, { short: string; tone: string; text: string }> = {
  美团: { short: "美", tone: "bg-[#ffc300]", text: "text-[#1a1a1a]" },
  携程: { short: "携", tone: "bg-[#2577e3]", text: "text-white" },
  抖音: { short: "抖", tone: "bg-[#161823]", text: "text-white" },
  飞猪: { short: "飞", tone: "bg-[#ff6a00]", text: "text-white" },
  门店: { short: "店", tone: "bg-[#64748b]", text: "text-white" },
  轻住直营: { short: "轻", tone: "bg-[#14b8a6]", text: "text-white" },
};

function ChannelMark({ name, size = "sm" }: { name: string; size?: "sm" | "md" }) {
  const key = Object.keys(PLATFORM_ICON).find((k) => name.includes(k)) || "";
  const meta = PLATFORM_ICON[key] || { short: name.slice(0, 1), tone: "bg-[#0071e3]", text: "text-white" };
  const box = size === "md" ? "h-8 w-8 text-[13px]" : "h-5 w-5 text-[10px]";
  return (
    <span
      className={`inline-flex ${box} shrink-0 items-center justify-center rounded-md font-bold ${meta.tone} ${meta.text}`}
    >
      {meta.short}
    </span>
  );
}

const DEMO_H = "h-[580px]";

export function MiniPmsDemo() {
  const [tab, setTab] = useState<TabId>("room");
  const [rooms, setRooms] = useState(INIT_ROOMS);
  const [roomFilter, setRoomFilter] = useState<"all" | RoomStatus>("all");
  const [selectedRoom, setSelectedRoom] = useState("801");
  const [selectedOrder, setSelectedOrder] = useState(0);
  const [selectedComment, setSelectedComment] = useState(0);
  const [selectedChannel, setSelectedChannel] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const [reportTab, setReportTab] = useState<
    "overview" | "channel" | "roomtype" | "trend" | "shift"
  >("overview");
  const { openDemo, openLead } = useLeadModal();

  function notify(msg: string) {
    setToast(msg);
  }

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2000);
    return () => clearTimeout(t);
  }, [toast]);

  const stats = useMemo(() => {
    const occ = rooms.filter((r) => r.status === "occ" || r.status === "leaving").length;
    const vacant = rooms.filter((r) => r.status === "vacant").length;
    const dirty = rooms.filter((r) => r.status === "dirty").length;
    const arriving = rooms.filter((r) => r.status === "arriving").length;
    const hold = rooms.filter((r) => r.status === "hold").length;
    return {
      occ,
      vacant,
      dirty,
      arriving,
      hold,
      rate: Math.round((occ / Math.max(rooms.length - hold, 1)) * 100),
      total: rooms.length,
      revenue: 18640 + occ * 120,
    };
  }, [rooms]);

  const visibleRooms =
    roomFilter === "all" ? rooms : rooms.filter((r) => r.status === roomFilter);
  const currentRoom = rooms.find((r) => r.no === selectedRoom) || rooms[0];

  // 筛选后若当前选中不在列表，自动选中第一个可见房卡
  useEffect(() => {
    const list =
      roomFilter === "all"
        ? rooms
        : rooms.filter((r) => r.status === roomFilter);
    if (list.length === 0) return;
    if (!list.some((r) => r.no === selectedRoom)) {
      setSelectedRoom(list[0].no);
    }
  }, [roomFilter, rooms, selectedRoom]);

  function demoAction(label: string) {
    notify(`已选择：${label}`);
  }

  function setRoomStatus(status: RoomStatus, tip: string) {
    setRooms((prev) =>
      prev.map((r) => {
        if (r.no !== currentRoom.no) return r;
        if (status === "vacant" || status === "dirty" || status === "hold") {
          return { no: r.no, type: r.type, status };
        }
        if (status === "occ") {
          return {
            ...r,
            status,
            guest: r.guest || "散客",
            nights: r.nights || 1,
            channel: r.channel || "门店",
          };
        }
        return { ...r, status };
      })
    );
    notify(tip);
  }

  function mockCheckIn() {
    setRoomStatus("occ", "已办理入住");
  }

  function mockCheckOut() {
    setRoomStatus("dirty", "已退房");
  }

  function mockSetClean() {
    setRoomStatus("vacant", "已置净");
  }

  function mockSetDirty() {
    setRoomStatus("dirty", "已置脏");
  }

  function mockSetHold() {
    setRoomStatus("hold", "已停用");
  }

  return (
    <div
      className={`relative flex ${DEMO_H} flex-col overflow-hidden rounded-2xl border border-white/50 bg-white`}
    >
      <div className="flex h-10 shrink-0 items-center justify-between gap-1 bg-gradient-to-r from-[#0071e3] via-[#2997ff] to-[#14b8a6] px-2.5">
        <div className="flex min-w-0 items-center gap-1">
          <div className="shrink-0 px-1 text-[12px] font-semibold tracking-tight text-white">
            轻赢宝
          </div>
          <div className="flex gap-0.5 overflow-x-auto">
            {TABS.map((t) => {
              const on = tab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTab(t.id)}
                  className={`shrink-0 rounded-md px-2.5 py-1 text-[11px] font-medium transition active:scale-95 ${
                    on
                      ? "bg-white text-[#0071e3] shadow-sm"
                      : "text-white/80 hover:bg-white/15 hover:text-white"
                  }`}
                >
                  {t.label}
                </button>
              );
            })}
          </div>
        </div>
        <span className="shrink-0 rounded-full bg-white/20 px-2.5 py-0.5 text-[10px] font-medium text-white">
          轻住酒店
        </span>
      </div>

      <div className="relative z-10 min-h-0 flex-1 overflow-hidden bg-[#eef3fa] text-slate-800">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={tab}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.12 }}
            className="h-full min-h-0"
            style={{ pointerEvents: "auto" }}
          >
            {tab === "home" && (
              <HomeRP stats={stats} onGo={setTab} onAction={demoAction} />
            )}
            {tab === "room" && (
              <RoomRP
                rooms={visibleRooms}
                filter={roomFilter}
                setFilter={setRoomFilter}
                selected={selectedRoom}
                setSelected={setSelectedRoom}
                current={currentRoom}
                stats={stats}
                onCheckIn={mockCheckIn}
                onCheckOut={mockCheckOut}
                onSetClean={mockSetClean}
                onSetDirty={mockSetDirty}
                onSetHold={mockSetHold}
              />
            )}
            {tab === "order" && (
              <OrderRP
                orders={ORDERS}
                pick={selectedOrder}
                setPick={setSelectedOrder}
                onAction={demoAction}
              />
            )}
            {tab === "channel" && (
              <ChannelRP
                list={CHANNELS}
                pick={selectedChannel}
                setPick={setSelectedChannel}
                onAction={demoAction}
              />
            )}
            {tab === "comment" && (
              <CommentRP
                list={COMMENTS}
                pick={selectedComment}
                setPick={setSelectedComment}
                onAction={demoAction}
              />
            )}
            {tab === "hardware" && <HardwareRP onAction={demoAction} />}
            {tab === "report" && (
              <ReportRP
                stats={stats}
                reportTab={reportTab}
                setReportTab={setReportTab}
                onAction={demoAction}
              />
            )}
          </motion.div>
        </AnimatePresence>

        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="absolute bottom-2 left-1/2 z-20 w-[min(92%,20rem)] -translate-x-1/2 rounded-full bg-[#0071e3]/95 px-3 py-2 text-center text-[11px] font-medium text-white shadow-lg backdrop-blur"
            >
              {toast}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="flex h-9 shrink-0 items-center justify-between gap-2 border-t border-slate-200 bg-white px-3">
        <div className="text-[11px] font-medium text-slate-500">
          {TABS.find((t) => t.id === tab)?.label}
        </div>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => openLead({ fromDemo: true })}
            className="rounded-full border border-slate-200 px-2.5 py-1 text-[10px] font-semibold text-slate-700 hover:bg-slate-50"
          >
            获取方案
          </button>
          <button
            type="button"
            onClick={() => openDemo()}
            className="rounded-full bg-[#0071e3] px-2.5 py-1 text-[10px] font-medium text-white hover:bg-[#0077ed]"
          >
            打开系统
          </button>
        </div>
      </div>
    </div>
  );
}

/* ========== 首页：左常用入口，右热点+待办 ========== */
function HomeRP({
  stats,
  onGo,
  onAction,
}: {
  stats: {
    rate: number;
    vacant: number;
    occ: number;
    dirty: number;
    arriving: number;
    revenue: number;
  };
  onGo: (t: TabId) => void;
  onAction: (s: string) => void;
}) {
  const [hotPick, setHotPick] = useState(0);
  const hot = HOT_EVENTS[hotPick];

  return (
    <div className="flex h-full flex-col gap-2 overflow-hidden bg-gradient-to-b from-slate-50 to-slate-100/80 p-2.5">
      <div className="grid shrink-0 grid-cols-4 gap-1.5">
        {[
          { k: "出租率", v: `${stats.rate}%`, t: "report" as TabId, c: "from-blue-600 to-cyan-500" },
          { k: "在住", v: String(stats.occ), t: "room" as TabId, c: "from-emerald-600 to-teal-500" },
          { k: "预抵", v: String(stats.arriving), t: "order" as TabId, c: "from-teal-600 to-cyan-500" },
          { k: "今日营收", v: `¥${(stats.revenue / 1000).toFixed(1)}k`, t: "report" as TabId, c: "from-slate-700 to-slate-600" },
        ].map((x) => (
          <button
            key={x.k}
            type="button"
            onClick={() => onGo(x.t)}
            className={`rounded-xl bg-gradient-to-br ${x.c} p-2.5 text-left text-white shadow-md shadow-slate-300/40 transition hover:scale-[1.02] hover:brightness-110 active:scale-[0.98]`}
          >
            <div className="text-[10px] font-medium text-white/85">{x.k}</div>
            <div className="mt-1 text-lg font-black leading-none tracking-tight">{x.v}</div>
          </button>
        ))}
      </div>

      <div className="grid min-h-0 flex-1 gap-2 sm:grid-cols-[0.9fr_1.1fr]">
        {/* 左侧：常用入口 */}
        <div className="flex min-h-0 flex-col rounded-xl border border-white/80 bg-white p-2.5 shadow-lg shadow-slate-200/80">
          <div className="mb-2 flex items-center justify-between">
            <div className="text-xs font-extrabold text-slate-900">常用入口</div>
            <span className="rounded-full bg-blue-50 px-2 py-0.5 text-[9px] font-bold text-blue-600">
              点击进入
            </span>
          </div>
          <div className="grid min-h-0 flex-1 grid-cols-2 content-start gap-1.5">
            {(
              [
                ["房态", "room", "色块房卡"],
                ["订单", "order", "全渠道单"],
                ["渠道", "channel", "价库同步"],
                ["评论", "comment", "全网评价"],
                ["报表", "report", "经营分析"],
                ["硬件", "hardware", "电竞监测"],
              ] as const
            ).map(([label, id, sub]) => (
              <button
                key={label}
                type="button"
                onClick={() => onGo(id)}
                className="group rounded-xl border border-slate-100 bg-gradient-to-br from-white to-slate-50 px-2.5 py-2.5 text-left shadow-sm transition hover:border-blue-300 hover:from-blue-50 hover:to-cyan-50 hover:shadow-md active:scale-[0.98]"
              >
                <div className="text-xs font-extrabold text-slate-900 group-hover:text-blue-700">
                  {label}
                </div>
                <div className="mt-0.5 text-[10px] font-medium text-slate-500">
                  {sub}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* 右侧：热点事件 + 待办 */}
        <div className="flex min-h-0 flex-col gap-2">
          <div className="flex min-h-0 flex-[1.35] flex-col overflow-hidden rounded-xl border border-teal-100 bg-white shadow-lg shadow-teal-100/60">
            <div className="flex items-center justify-between bg-gradient-to-r from-teal-600 to-cyan-500 px-2.5 py-1.5">
              <div className="text-xs font-extrabold text-white">热点事件</div>
              <span className="rounded-full bg-white/20 px-2 py-0.5 text-[9px] font-bold text-white">
                城市热点
              </span>
            </div>
            <div className="min-h-0 flex-1 space-y-1 overflow-y-auto p-1.5">
              {HOT_EVENTS.map((e, i) => (
                <button
                  key={e.title}
                  type="button"
                  onClick={() => setHotPick(i)}
                  className={`w-full rounded-lg px-2 py-1.5 text-left transition ${
                    i === hotPick
                      ? "bg-gradient-to-r from-teal-600 to-cyan-500 text-white shadow-sm"
                      : "bg-teal-50/70 text-slate-700 hover:bg-teal-50"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold">
                      [{e.city}] {e.title}
                    </span>
                    <span
                      className={`shrink-0 text-[10px] font-semibold ${
                        i === hotPick ? "text-white/85" : "text-teal-600"
                      }`}
                    >
                      {e.when}
                    </span>
                  </div>
                </button>
              ))}
            </div>
            <div className="border-t border-teal-100 bg-gradient-to-r from-teal-50 to-cyan-50 px-2.5 py-2 text-[10px] leading-4 text-slate-700">
              <span className="font-extrabold text-teal-700">经营提示 · </span>
              {hot.tip}
            </div>
          </div>

          <div className="min-h-0 flex-1 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-md">
            <div className="flex items-center justify-between border-b border-slate-100 px-2.5 py-1.5">
              <div className="text-xs font-extrabold text-slate-900">待办</div>
              <button
                type="button"
                onClick={() => onAction("全部已读")}
                className="text-[10px] font-bold text-blue-600 hover:underline"
              >
                全部已读
              </button>
            </div>
            <div className="space-y-1 overflow-y-auto p-1.5">
              {[
                { t: `${stats.arriving} 间预抵待关注`, tab: "room" as TabId, tone: "bg-teal-50 text-teal-800" },
                { t: "评论待回复", tab: "comment" as TabId, tone: "bg-rose-50 text-rose-800" },
                { t: "脏房待清扫", tab: "room" as TabId, tone: "bg-slate-100 text-slate-700" },
              ].map((item) => (
                <button
                  key={item.t}
                  type="button"
                  onClick={() => onGo(item.tab)}
                  className={`flex w-full items-center justify-between rounded-lg px-2 py-1.5 text-left text-[11px] font-semibold ${item.tone} transition hover:brightness-95`}
                >
                  <span>{item.t}</span>
                  <span>→</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** 房态：略放大房卡 + 右侧进度条汇总 + 大操作键 */
function RoomRP({
  rooms,
  filter,
  setFilter,
  selected,
  setSelected,
  current,
  stats,
  onCheckIn,
  onCheckOut,
  onSetClean,
  onSetDirty,
  onSetHold,
}: {
  rooms: Room[];
  filter: "all" | RoomStatus;
  setFilter: (f: "all" | RoomStatus) => void;
  selected: string;
  setSelected: (n: string) => void;
  current: Room;
  stats: {
    rate: number;
    occ: number;
    total: number;
    vacant: number;
    dirty: number;
    arriving: number;
    hold: number;
  };
  onCheckIn: () => void;
  onCheckOut: () => void;
  onSetClean: () => void;
  onSetDirty: () => void;
  onSetHold: () => void;
}) {
  const filters: { id: "all" | RoomStatus; label: string }[] = [
    { id: "all", label: "全部" },
    { id: "vacant", label: "空净" },
    { id: "occ", label: "在住" },
    { id: "arriving", label: "预抵" },
    { id: "leaving", label: "预离" },
    { id: "dirty", label: "脏房" },
    { id: "hold", label: "停用" },
  ];

  const typeSummary = useMemo(() => {
    const map = new Map<string, number>();
    for (const r of rooms) map.set(r.type, (map.get(r.type) || 0) + 1);
    return [...map.entries()].sort((a, b) => b[1] - a[1]);
  }, [rooms]);

  const channelSummary = useMemo(() => {
    const map = new Map<string, number>();
    for (const r of rooms) {
      if (!r.channel) continue;
      map.set(r.channel, (map.get(r.channel) || 0) + 1);
    }
    return [...map.entries()].sort((a, b) => b[1] - a[1]);
  }, [rooms]);

  return (
    <div className="flex h-full w-full flex-col overflow-hidden bg-[#f5f7fb]">
      <div className="flex h-8 shrink-0 items-center gap-1 overflow-x-auto border-b border-black/[0.06] bg-white px-2">
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setFilter(f.id)}
            className={`shrink-0 rounded-md px-2 py-0.5 text-[10px] font-semibold transition ${
              filter === f.id
                ? "bg-[#0071e3] text-white"
                : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            {f.label}
          </button>
        ))}
        <span className="ml-auto shrink-0 text-[9px] font-medium text-slate-500">
          {stats.vacant}空 · {stats.occ}住 · {stats.rate}%
        </span>
      </div>

      <div className="flex min-h-0 flex-1 overflow-hidden">
        {/* 24 间 · 4×6 铺满，不滚动 */}
        <div className="min-h-0 min-w-0 flex-1 overflow-hidden p-1.5">
          <div className="grid h-full grid-cols-4 grid-rows-6 gap-1">
            {rooms.map((room) => {
              const s = STATUS[room.status];
              const on = selected === room.no;
              const tag = cornerTag(room);
              return (
                <button
                  key={room.no}
                  type="button"
                  onClick={() => setSelected(room.no)}
                  className={`relative flex min-h-0 flex-col items-start overflow-hidden rounded-[5px] px-1.5 py-1 text-left transition ${s.bg} ${s.text} ${
                    on
                      ? "z-[1] ring-2 ring-[#0071e3] ring-offset-1 brightness-110"
                      : "hover:brightness-105"
                  }`}
                >
                  {tag ? (
                    <span className="absolute right-1 top-1 z-[1] rounded-[2px] bg-black/30 px-1 text-[9px] font-bold leading-[13px]">
                      {tag}
                    </span>
                  ) : null}

                  <div className="w-full truncate pr-5 text-[11px] font-bold leading-[14px]">
                    {room.no}
                    <span className="ml-1 text-[9px] font-medium opacity-90">
                      {room.type}
                    </span>
                  </div>
                  <div className="mt-0.5 w-full truncate text-[10px] font-semibold leading-[12px]">
                    {room.guest
                      ? `${room.guest}${room.nights ? ` · ${room.nights}晚` : ""}`
                      : room.status === "hold"
                        ? "停用"
                        : "可排房"}
                  </div>
                  {room.channel ? (
                    <span
                      className="mt-auto max-w-full truncate rounded-[2px] bg-black/25 px-1 text-[8px] leading-[13px]"
                      style={{ width: "fit-content", display: "inline-block" }}
                    >
                      {room.channel}
                    </span>
                  ) : (
                    <span className="mt-auto" />
                  )}
                </button>
              );
            })}
          </div>
          {rooms.length === 0 && (
            <div className="py-8 text-center text-xs text-slate-500">无匹配房间</div>
          )}
        </div>

        {/* 右侧：汇总可滚动，房态方块不改 */}
        <div className="flex w-[128px] shrink-0 flex-col border-l border-slate-200/80 bg-[#f8fafc]">
          <div className="min-h-0 flex-1 space-y-1.5 overflow-y-auto overscroll-contain p-1.5">
            <div className="rounded-lg bg-white px-1.5 py-1.5 shadow-sm ring-1 ring-slate-100">
              <div className="text-[9px] font-bold tracking-wide text-[#0071e3]">
                房型汇总
              </div>
              <div className="mt-1 space-y-0.5">
                {typeSummary.map(([name, n]) => (
                  <div
                    key={name}
                    className="flex items-center justify-between gap-1 rounded bg-[#f0f7ff] px-1 py-0.5 text-[10px] leading-[15px]"
                  >
                    <span className="min-w-0 truncate font-semibold text-slate-800">
                      {name}
                    </span>
                    <span className="shrink-0 font-bold text-[#0071e3]">{n}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-lg bg-white px-1.5 py-1.5 shadow-sm ring-1 ring-slate-100">
              <div className="text-[9px] font-bold tracking-wide text-[#14b8a6]">
                渠道汇总
              </div>
              <div className="mt-1 space-y-0.5">
                {channelSummary.length === 0 ? (
                  <div className="text-[10px] text-slate-400">—</div>
                ) : (
                  channelSummary.map(([name, n]) => (
                    <div
                      key={name}
                      className="flex items-center justify-between gap-1 rounded bg-[#f0fdfa] px-1 py-0.5 text-[10px] leading-[15px]"
                    >
                      <span className="flex min-w-0 items-center gap-1">
                        <ChannelMark name={name} />
                        <span className="truncate font-semibold text-slate-800">
                          {name.replace("直连", "")}
                        </span>
                      </span>
                      <span className="shrink-0 font-bold text-[#0f766e]">{n}</span>
                    </div>
                  ))
                )}
              </div>
            </div>

            <div className="rounded-lg bg-white px-1.5 py-1.5 shadow-sm ring-1 ring-slate-100">
              <div className="text-[9px] font-bold tracking-wide text-slate-500">
                房态汇总
              </div>
              <div className="mt-1 space-y-0.5">
                {[
                  ["空净", stats.vacant, "#1f6aff"],
                  ["在住", stats.occ, "#09b36e"],
                  ["预抵", stats.arriving, "#0f9f8a"],
                  ["脏房", stats.dirty, "#9aa3af"],
                  ["停用", stats.hold, "#6b7280"],
                ].map(([k, v, c]) => (
                  <div
                    key={String(k)}
                    className="flex items-center justify-between rounded px-1 py-0.5 text-[10px] leading-[15px]"
                    style={{ background: `${c}12` }}
                  >
                    <span className="flex items-center gap-1.5 font-semibold text-slate-700">
                      <i
                        className="inline-block h-1.5 w-1.5 rounded-[1px]"
                        style={{ background: String(c) }}
                      />
                      {k}
                    </span>
                    <span className="font-bold text-slate-900">{v as number}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="shrink-0 border-t border-slate-200 bg-white p-2">
            <div className="mb-1.5 flex items-center justify-between gap-1">
              <div className="min-w-0">
                <div className="text-[12px] font-extrabold leading-none text-slate-900">
                  {current.no}
                </div>
                <div className="mt-0.5 truncate text-[9px] text-slate-500">
                  {current.type}
                  {current.guest ? ` · ${current.guest}` : ""}
                </div>
              </div>
              <span
                className={`shrink-0 rounded px-1.5 py-0.5 text-[9px] font-bold text-white ${STATUS[current.status].bg}`}
              >
                {STATUS[current.status].label}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-1">
              <button type="button" onClick={onCheckIn} className="h-7 rounded-md bg-[#09b36e] text-[10px] font-extrabold text-white shadow-sm shadow-emerald-500/25 transition hover:brightness-110 active:scale-[0.98]">入住</button>
              <button type="button" onClick={onCheckOut} className="h-7 rounded-md bg-[#e8943a] text-[10px] font-extrabold text-white shadow-sm shadow-orange-500/25 transition hover:brightness-110 active:scale-[0.98]">退房</button>
              <button type="button" onClick={onSetClean} className="h-7 rounded-md bg-[#1f6aff] text-[10px] font-extrabold text-white shadow-sm shadow-blue-500/25 transition hover:brightness-110 active:scale-[0.98]">置净</button>
              <button type="button" onClick={onSetDirty} className="h-7 rounded-md bg-[#9aa3af] text-[10px] font-extrabold text-white shadow-sm transition hover:brightness-110 active:scale-[0.98]">置脏</button>
              <button type="button" onClick={onSetHold} className="col-span-2 h-7 rounded-md bg-[#6b7280] text-[10px] font-extrabold text-white shadow-sm transition hover:brightness-110 active:scale-[0.98]">停用</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function HardwareRP({ onAction }: { onAction: (s: string) => void }) {
  const devices = [
    { room: "801", pc: "PC-A01", status: "正常", cpu: "OK", gpu: "OK", disk: "OK" },
    { room: "802", pc: "PC-A02", status: "预警", cpu: "OK", gpu: "变动", disk: "OK" },
    { room: "806", pc: "PC-B01", status: "正常", cpu: "OK", gpu: "OK", disk: "OK" },
    { room: "810", pc: "PC-B04", status: "预警", cpu: "OK", gpu: "OK", disk: "拔出" },
    { room: "815", pc: "PC-C02", status: "正常", cpu: "OK", gpu: "OK", disk: "OK" },
    { room: "821", pc: "PC-C08", status: "正常", cpu: "OK", gpu: "OK", disk: "OK" },
  ];
  const alerts = [
    { time: "14:22", room: "802", msg: "显卡序列号变更，疑似硬件拆换", to: "老板 / 管家 / PMS" },
    { time: "11:05", room: "810", msg: "机械硬盘被拔出", to: "老板 / 管家 / PMS" },
  ];

  return (
    <div className="flex h-full min-h-0 flex-col gap-2 overflow-hidden p-2.5">
      <div className="flex items-center justify-between rounded-lg bg-gradient-to-r from-[#0071e3] to-[#14b8a6] px-3 py-2 text-white">
        <div>
          <div className="text-xs font-extrabold">电竞硬件监测</div>
          <div className="text-[10px] text-white/75">实时监测 · 变动预警 · 多端通知</div>
        </div>
        <button
          type="button"
          onClick={() => onAction("刷新监测")}
          className="rounded bg-white/20 px-2.5 py-1 text-[10px] font-bold text-white hover:bg-white/30"
        >
          刷新
        </button>
      </div>
      <div className="grid min-h-0 flex-1 gap-2 sm:grid-cols-[1.15fr_0.85fr]">
        <div className="min-h-0 overflow-y-auto rounded-xl border border-slate-200 bg-white">
          <div className="border-b border-slate-100 px-2 py-1.5 text-[11px] font-bold text-slate-700">
            房间设备状态
          </div>
          <table className="w-full text-left text-[10px]">
            <thead className="bg-slate-50 text-slate-500">
              <tr>
                <th className="px-2 py-1.5">房号</th>
                <th className="px-2 py-1.5">设备</th>
                <th className="px-2 py-1.5">状态</th>
                <th className="px-2 py-1.5">GPU</th>
                <th className="px-2 py-1.5">硬盘</th>
              </tr>
            </thead>
            <tbody>
              {devices.map((d) => (
                <tr
                  key={d.pc}
                  className="cursor-pointer border-t border-slate-100 hover:bg-slate-50"
                  onClick={() => onAction(`查看${d.room}详情`)}
                >
                  <td className="px-2 py-2 font-bold">{d.room}</td>
                  <td className="px-2 py-2">{d.pc}</td>
                  <td className="px-2 py-2">
                    <span
                      className={`rounded px-1.5 py-0.5 text-[9px] font-bold ${
                        d.status === "预警"
                          ? "bg-rose-100 text-rose-700"
                          : "bg-emerald-100 text-emerald-700"
                      }`}
                    >
                      {d.status}
                    </span>
                  </td>
                  <td className="px-2 py-2">{d.gpu}</td>
                  <td className="px-2 py-2">{d.disk}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="min-h-0 overflow-y-auto rounded-xl border border-slate-200 bg-white p-2">
          <div className="text-[11px] font-bold text-slate-700">预警通知</div>
          <div className="mt-1.5 space-y-1.5">
            {alerts.map((a) => (
              <button
                key={a.time + a.room}
                type="button"
                onClick={() => onAction("处理预警")}
                className="w-full rounded-lg border border-rose-100 bg-rose-50 px-2 py-2 text-left"
              >
                <div className="text-[10px] font-bold text-rose-700">
                  {a.time} · {a.room}
                </div>
                <div className="mt-0.5 text-[10px] text-slate-700">{a.msg}</div>
                <div className="mt-0.5 text-[9px] text-slate-500">通知：{a.to}</div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function OrderRP({
  orders,
  pick,
  setPick,
  onAction,
}: {
  orders: typeof ORDERS;
  pick: number;
  setPick: (n: number) => void;
  onAction: (s: string) => void;
}) {
  const o = orders[pick];
  return (
    <div className="grid h-full grid-cols-1 overflow-hidden sm:grid-cols-[1.1fr_0.9fr]">
      <div className="overflow-y-auto border-b border-slate-200 bg-white sm:border-b-0 sm:border-r">
        <div className="sticky top-0 z-10 border-b border-slate-100 bg-white px-2 py-1.5 text-[11px] font-bold text-slate-700">
          订单列表
        </div>
        <div className="space-y-1 p-1.5">
          {orders.map((row, i) => {
            const on = i === pick;
            return (
              <button
                key={row.id}
                type="button"
                onClick={() => setPick(i)}
                className={`flex w-full items-center justify-between rounded-lg px-2 py-2 text-left text-[11px] transition active:scale-[0.99] ${
                  on
                    ? "bg-[#eef6ff] ring-1 ring-[#0071e3]/35"
                    : "bg-slate-50 hover:bg-blue-50"
                }`}
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 font-bold text-slate-900">
                    <ChannelMark name={row.channel} />
                    {row.guest} · {row.channel}
                  </div>
                  <div className="mt-0.5 text-slate-500">
                    {row.room} · {row.arrive}→{row.leave}
                  </div>
                </div>
                <div className="shrink-0 text-right font-bold text-[#0071e3]">
                  ¥{row.price}
                </div>
              </button>
            );
          })}
        </div>
      </div>
      <div className="overflow-y-auto bg-[#f5f8fc] p-2">
        <div className="rounded-xl bg-white p-3 shadow-sm ring-1 ring-slate-100">
          <div className="font-mono text-xs font-bold text-[#0071e3]">{o.id}</div>
          <div className="mt-2 grid grid-cols-2 gap-1.5 text-[11px]">
            {[
              ["客人", o.guest],
              ["渠道", o.channel],
              ["房号", o.room],
              ["状态", o.st],
              ["入住", o.arrive],
              ["离店", o.leave],
              ["房价", `¥${o.price}`],
              ["类型", "全日房"],
            ].map(([k, v]) => (
              <div key={k} className="rounded-lg bg-[#f0f7ff] px-2 py-1.5">
                <div className="text-[9px] text-slate-400">{k}</div>
                <div className="font-bold text-slate-800">{v}</div>
              </div>
            ))}
          </div>
          <div className="mt-2 flex flex-wrap gap-1">
            {["确认", "排房", "入住", "打印"].map((a) => (
              <button
                key={a}
                type="button"
                onClick={() => onAction(a)}
                className="rounded-md bg-[#0071e3] px-2 py-1 text-[10px] font-bold text-white transition hover:bg-[#0077ed] active:scale-95"
              >
                {a}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ChannelRP({
  list,
  pick,
  setPick,
  onAction,
}: {
  list: typeof CHANNELS;
  pick: number;
  setPick: (n: number) => void;
  onAction: (s: string) => void;
}) {
  const c = list[pick];
  return (
    <div className="h-full overflow-y-auto p-2.5">
      <div className="mb-2 flex items-center justify-between">
        <div className="text-xs font-bold text-slate-700">渠道直连</div>
        <button
          type="button"
          onClick={() => onAction("同步价库")}
          className="rounded-full bg-[#0071e3] px-2.5 py-1 text-[10px] font-bold text-white transition hover:bg-[#0077ed] active:scale-95"
        >
          同步价库
        </button>
      </div>
      <div className="grid grid-cols-2 gap-1.5">
        {list.map((ch, i) => {
          const on = i === pick;
          return (
            <button
              key={ch.name}
              type="button"
              onClick={() => setPick(i)}
              className={`rounded-xl border bg-white p-2 text-left transition active:scale-[0.98] ${
                on
                  ? "border-[#0071e3] shadow-md shadow-blue-500/15 ring-1 ring-[#0071e3]/20"
                  : "border-slate-100 hover:border-blue-200"
              }`}
            >
              <div className="flex items-center gap-2">
                <span
                  className={`grid h-8 w-8 place-items-center rounded-lg text-[13px] font-bold ${ch.tone} ${ch.text}`}
                >
                  {ch.short}
                </span>
                <div className="min-w-0">
                  <div className="truncate text-[11px] font-bold text-slate-900">
                    {ch.name}
                  </div>
                  <div className="text-[10px] text-slate-500">
                    {ch.sync} · {ch.orders} 单
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>
      <div className="mt-2 rounded-xl bg-white p-2.5 text-[11px] text-slate-600 shadow-sm ring-1 ring-slate-100">
        <div className="flex items-center gap-2">
          <ChannelMark name={c.name} size="md" />
          <span className="font-bold text-slate-900">{c.name}</span>
        </div>
        <div className="mt-1.5 flex gap-1">
          {["查看日志", "暂停", "恢复"].map((a) => (
            <button
              key={a}
              type="button"
              onClick={() => onAction(a)}
              className="rounded-md bg-[#eef6ff] px-2 py-1 text-[10px] font-bold text-[#0071e3] transition hover:bg-[#dcecff] active:scale-95"
            >
              {a}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function CommentRP({
  list,
  pick,
  setPick,
  onAction,
}: {
  list: typeof COMMENTS;
  pick: number;
  setPick: (n: number) => void;
  onAction: (s: string) => void;
}) {
  const c = list[pick];
  return (
    <div className="grid h-full overflow-hidden sm:grid-cols-2">
      <div className="overflow-y-auto border-b border-slate-200 bg-white sm:border-b-0 sm:border-r">
        {list.map((row, i) => {
          const on = i === pick;
          return (
            <button
              key={row.time + row.user}
              type="button"
              onClick={() => setPick(i)}
              className={`block w-full border-b border-slate-50 px-2.5 py-2 text-left transition ${
                on ? "bg-[#eef6ff]" : "hover:bg-slate-50"
              }`}
            >
              <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-900">
                <ChannelMark name={row.platform} />
                {row.platform}
                <span className="font-semibold text-amber-500">
                  {"★".repeat(row.score)}
                </span>
              </div>
              <div className="mt-0.5 line-clamp-2 text-[10px] text-slate-600">
                {row.text}
              </div>
            </button>
          );
        })}
      </div>
      <div className="overflow-y-auto bg-[#f5f8fc] p-2.5">
        <div className="rounded-xl bg-white p-3 shadow-sm ring-1 ring-slate-100">
          <div className="flex items-center gap-2">
            <ChannelMark name={c.platform} size="md" />
            <div>
              <div className="text-sm font-bold text-slate-900">
                {c.platform}
                <span className="ml-1 text-amber-500">{c.score}分</span>
              </div>
              <div className="text-[10px] text-slate-500">
                {c.time} · {c.room}
              </div>
            </div>
          </div>
          <p className="mt-2 text-xs leading-5 text-slate-700">{c.text}</p>
          <div className="mt-2 flex flex-wrap gap-1">
            {["回复", "快捷话术", "申诉"].map((a) => (
              <button
                key={a}
                type="button"
                onClick={() => onAction(a)}
                className="rounded-md bg-[#0071e3] px-2 py-1 text-[10px] font-bold text-white transition hover:bg-[#0077ed] active:scale-95"
              >
                {a}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/** 更细的报表：多 tab + 明细表 */
function ReportRP({
  stats,
  reportTab,
  setReportTab,
  onAction,
}: {
  stats: { rate: number; occ: number; vacant: number; revenue: number; dirty: number; arriving: number; total: number; hold: number };
  reportTab: "overview" | "channel" | "roomtype" | "trend" | "shift";
  setReportTab: (t: "overview" | "channel" | "roomtype" | "trend" | "shift") => void;
  onAction: (s: string) => void;
}) {
  const channelRows = [
    { name: "美团", rooms: 42, amount: 11280, rate: "28%" },
    { name: "携程", rooms: 31, amount: 8960, rate: "22%" },
    { name: "抖音", rooms: 26, amount: 6240, rate: "18%" },
    { name: "飞猪", rooms: 18, amount: 4320, rate: "12%" },
    { name: "直销/门店", rooms: 24, amount: 5760, rate: "20%" },
  ];
  const roomtypeRows = [
    { name: "大床房", sold: 18, avail: 6, adr: 268, rev: 4824 },
    { name: "双床房", sold: 12, avail: 4, adr: 248, rev: 2976 },
    { name: "套房", sold: 5, avail: 2, adr: 388, rev: 1940 },
    { name: "家庭房", sold: 3, avail: 1, adr: 328, rev: 984 },
  ];
  const trend = [
    { d: "周一", rate: 58, rev: 12.1 },
    { d: "周二", rate: 62, rev: 13.4 },
    { d: "周三", rate: 55, rev: 11.8 },
    { d: "周四", rate: 70, rev: 15.2 },
    { d: "周五", rate: 78, rev: 17.6 },
    { d: "周六", rate: 88, rev: 19.9 },
    { d: "周日", rate: stats.rate, rev: Number((stats.revenue / 1000).toFixed(1)) },
  ];

  return (
    <div className="flex h-full flex-col overflow-hidden p-2">
      <div className="mb-1.5 flex shrink-0 flex-wrap items-center gap-1">
        {(
          [
            ["overview", "总览"],
            ["channel", "渠道明细"],
            ["roomtype", "房型明细"],
            ["trend", "近7日"],
            ["shift", "交班报表"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setReportTab(id)}
            className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${
              reportTab === id ? "bg-[#0071e3] text-white" : "bg-white text-slate-600"
            }`}
          >
            {label}
          </button>
        ))}
        <button
          type="button"
          onClick={() => onAction("导出报表")}
          className="ml-auto rounded bg-white px-2 py-1 text-[10px] font-bold text-slate-600 shadow-sm"
        >
          导出
        </button>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto rounded-xl bg-white p-2 shadow-sm">
        {reportTab === "overview" && (
          <div className="space-y-2">
            <div className="grid grid-cols-3 gap-1.5">
              {[
                { k: "出租率", v: `${stats.rate}%` },
                { k: "在住", v: String(stats.occ) },
                { k: "营收", v: `¥${stats.revenue.toLocaleString()}` },
                { k: "空净", v: String(stats.vacant) },
                { k: "脏房", v: String(stats.dirty) },
                { k: "预抵", v: String(stats.arriving) },
              ].map((x) => (
                <div key={x.k} className="rounded-lg bg-slate-50 px-2 py-2">
                  <div className="text-[9px] text-slate-400">{x.k}</div>
                  <div className="text-sm font-black text-slate-900">{x.v}</div>
                </div>
              ))}
            </div>
            <table className="w-full text-left text-[10px]">
              <thead className="text-slate-400">
                <tr>
                  <th className="py-1 font-semibold">指标</th>
                  <th className="py-1 font-semibold">本日</th>
                  <th className="py-1 font-semibold">本月累计</th>
                  <th className="py-1 font-semibold">环比</th>
                </tr>
              </thead>
              <tbody className="text-slate-700">
                {[
                  ["间夜", String(stats.occ), "412", "+8%"],
                  ["营收", `¥${stats.revenue}`, "¥286k", "+11%"],
                  ["ADR", "¥268", "¥255", "+5%"],
                  ["RevPAR", `¥${Math.round(stats.revenue / Math.max(stats.total, 1))}`, "¥198", "+7%"],
                ].map((row) => (
                  <tr key={row[0]} className="border-t border-slate-100">
                    {row.map((c) => (
                      <td key={c} className="py-1.5 font-semibold">
                        {c}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {reportTab === "channel" && (
          <table className="w-full text-left text-[10px]">
            <thead className="text-slate-400">
              <tr>
                <th className="py-1">渠道</th>
                <th className="py-1">间夜</th>
                <th className="py-1">营收</th>
                <th className="py-1">占比</th>
              </tr>
            </thead>
            <tbody>
              {channelRows.map((r) => (
                <tr
                  key={r.name}
                  className="cursor-pointer border-t border-slate-100 hover:bg-blue-50"
                  onClick={() => onAction(`${r.name}明细`)}
                >
                  <td className="py-1.5 font-bold text-slate-800">{r.name}</td>
                  <td className="py-1.5">{r.rooms}</td>
                  <td className="py-1.5 font-semibold">¥{r.amount.toLocaleString()}</td>
                  <td className="py-1.5">
                    <span className="inline-flex items-center gap-1">
                      {r.rate}
                      <span className="h-1.5 w-12 overflow-hidden rounded bg-slate-100">
                        <span
                          className="block h-full bg-blue-500"
                          style={{ width: r.rate }}
                        />
                      </span>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {reportTab === "roomtype" && (
          <table className="w-full text-left text-[10px]">
            <thead className="text-slate-400">
              <tr>
                <th className="py-1">房型</th>
                <th className="py-1">已售</th>
                <th className="py-1">可售</th>
                <th className="py-1">ADR</th>
                <th className="py-1">营收</th>
              </tr>
            </thead>
            <tbody>
              {roomtypeRows.map((r) => (
                <tr
                  key={r.name}
                  className="cursor-pointer border-t border-slate-100 hover:bg-blue-50"
                  onClick={() => onAction(`${r.name}分析`)}
                >
                  <td className="py-1.5 font-bold">{r.name}</td>
                  <td className="py-1.5">{r.sold}</td>
                  <td className="py-1.5">{r.avail}</td>
                  <td className="py-1.5">¥{r.adr}</td>
                  <td className="py-1.5 font-semibold">¥{r.rev}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {reportTab === "trend" && (
          <div>
            <div className="mb-2 flex h-28 items-end gap-1.5">
              {trend.map((b) => (
                <button
                  key={b.d}
                  type="button"
                  onClick={() => onAction(`${b.d}详情`)}
                  className="flex flex-1 flex-col items-center gap-0.5"
                >
                  <span className="text-[9px] font-bold text-slate-500">{b.rate}%</span>
                  <div
                    className="w-full rounded-t bg-gradient-to-t from-blue-700 to-cyan-400"
                    style={{ height: `${Math.max(b.rate, 12)}%`, minHeight: 16 }}
                  />
                  <span className="text-[9px] text-slate-400">{b.d}</span>
                </button>
              ))}
            </div>
            <table className="w-full text-left text-[10px]">
              <thead className="text-slate-400">
                <tr>
                  <th className="py-1">日期</th>
                  <th className="py-1">出租率</th>
                  <th className="py-1">营收(千)</th>
                </tr>
              </thead>
              <tbody>
                {trend.map((b) => (
                  <tr key={b.d} className="border-t border-slate-100">
                    <td className="py-1 font-semibold">{b.d}</td>
                    <td className="py-1">{b.rate}%</td>
                    <td className="py-1">¥{b.rev}k</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {reportTab === "shift" && (
          <div className="space-y-2 text-[10px]">
            <div className="rounded-lg bg-slate-50 px-2 py-2">
              <div className="font-bold text-slate-800">交班报表</div>
              <div className="mt-1 text-slate-500">
                班次：早班 08:00-20:00 · 交班人：店员A · 接班人：店员B
              </div>
            </div>
            <table className="w-full text-left">
              <thead className="text-slate-400">
                <tr>
                  <th className="py-1">项目</th>
                  <th className="py-1">数量/金额</th>
                  <th className="py-1">备注</th>
                </tr>
              </thead>
              <tbody className="text-slate-700">
                {[
                  ["开班在住", `${stats.occ} 间`, "含预离"],
                  ["本班入住", "6 间", "散客 4 / 协议 2"],
                  ["本班退房", "5 间", "正常退房"],
                  ["本班现付收款", "¥3,280", "微信/支付宝"],
                  ["本班挂账", "¥860", "协议单位"],
                  ["小商品入账", "¥126", "PMS 内入账"],
                  ["本班预抵未到", "1 间", "需跟进"],
                  ["交班现金/备用金", "¥500", "账实相符"],
                ].map((row) => (
                  <tr key={row[0]} className="border-t border-slate-100">
                    <td className="py-1.5 font-semibold">{row[0]}</td>
                    <td className="py-1.5 font-bold text-slate-900">{row[1]}</td>
                    <td className="py-1.5 text-slate-500">{row[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <button
              type="button"
              onClick={() => onAction("确认交班")}
              className="w-full rounded-lg bg-[#0071e3] py-2 text-[11px] font-bold text-white transition hover:bg-[#0077ed] active:scale-[0.99]"
            >
              确认交班
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export { MiniPmsDemo as PmsPreview };
