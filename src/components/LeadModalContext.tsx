"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { ConfigState } from "./Configurator";

export type ModalMode = "lead" | "demo" | "config" | null;

const defaultConfig: ConfigState = {
  version: "pro",
  needOps: false,
  hardware: [],
  bizType: "hotel",
  scale: "21-50",
  interestProducts: ["pms", "channel"],
};

type Ctx = {
  mode: ModalMode;
  config: ConfigState;
  setConfig: (c: ConfigState | ((prev: ConfigState) => ConfigState)) => void;
  openLead: (opts?: { fromDemo?: boolean }) => void;
  openDemo: () => void;
  openConfig: () => void;
  close: () => void;
  fromDemo: boolean;
};

const LeadModalContext = createContext<Ctx | null>(null);

export function LeadModalProvider({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<ModalMode>(null);
  const [config, setConfig] = useState<ConfigState>(defaultConfig);
  const [fromDemo, setFromDemo] = useState(false);

  const close = useCallback(() => {
    setMode(null);
    setFromDemo(false);
  }, []);

  const openLead = useCallback((opts?: { fromDemo?: boolean }) => {
    setFromDemo(Boolean(opts?.fromDemo));
    setMode("lead");
  }, []);

  const openDemo = useCallback(() => setMode("demo"), []);
  const openConfig = useCallback(() => setMode("config"), []);

  useEffect(() => {
    if (!mode) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [mode, close]);

  const value = useMemo(
    () => ({
      mode,
      config,
      setConfig,
      openLead,
      openDemo,
      openConfig,
      close,
      fromDemo,
    }),
    [mode, config, openLead, openDemo, openConfig, close, fromDemo]
  );

  return (
    <LeadModalContext.Provider value={value}>{children}</LeadModalContext.Provider>
  );
}

export function useLeadModal() {
  const ctx = useContext(LeadModalContext);
  if (!ctx) throw new Error("useLeadModal must be used within LeadModalProvider");
  return ctx;
}
