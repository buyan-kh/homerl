"use client";

import { useSyncExternalStore } from "react";
import { getServerMastery, loadMastery, subscribeMastery, todayKey } from "@/lib/leetcode-mastery";

function subscribeToday(cb: () => void) {
  const id = window.setInterval(cb, 60_000);
  window.addEventListener("focus", cb);
  return () => {
    window.clearInterval(id);
    window.removeEventListener("focus", cb);
  };
}

function getServerToday() {
  return "";
}

export function useMastery() {
  return useSyncExternalStore(subscribeMastery, loadMastery, getServerMastery);
}

export function useTodayKey() {
  return useSyncExternalStore(subscribeToday, todayKey, getServerToday);
}
