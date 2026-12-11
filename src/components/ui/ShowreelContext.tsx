"use client";

import React, { createContext, useContext, useState, useCallback } from "react";

export type MotionPreset =
  | "hero-reel"
  | "sync-installation"
  | "type-pressure"
  | "visual-system"
  | "services-system"
  | "workflow-pipeline"
  | "tool-grid"
  | "tool-type"
  | "tool-scan"
  | "studio-reel"
  | "portrait-max"
  | "portrait-network";

export interface ReelItem {
  title: string;
  subtitle: string;
  year: string;
  preset: MotionPreset;
}

interface ShowreelContextValue {
  activeReel: ReelItem | null;
  openReel: (item?: ReelItem) => void;
  closeReel: () => void;
}

const DEFAULT_SHOWREEL: ReelItem = {
  title: "MY DIGITAL WORLD — SHOWREEL 2026",
  subtitle: "Visual Identity • Kinetic Typography • Creative Coding & Motion",
  year: "2026",
  preset: "hero-reel",
};

const ShowreelContext = createContext<ShowreelContextValue>({
  activeReel: null,
  openReel: () => {},
  closeReel: () => {},
});

export function ShowreelProvider({ children }: { children: React.ReactNode }) {
  const [activeReel, setActiveReel] = useState<ReelItem | null>(null);

  const openReel = useCallback((item?: ReelItem) => {
    setActiveReel(item ?? DEFAULT_SHOWREEL);
  }, []);

  const closeReel = useCallback(() => {
    setActiveReel(null);
  }, []);

  return (
    <ShowreelContext.Provider value={{ activeReel, openReel, closeReel }}>
      {children}
    </ShowreelContext.Provider>
  );
}

export function useShowreel() {
  return useContext(ShowreelContext);
}
