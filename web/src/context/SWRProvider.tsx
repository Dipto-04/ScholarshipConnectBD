"use client";

import React, { ReactNode } from "react";
import { SWRConfig } from "swr";
import { Cache } from "swr/_internal";

const CACHE_KEY = "swr-cache-v1";

function localStorageProvider(): Cache {
  // SSR guard — on the server, return an empty in-memory Map
  if (typeof window === "undefined") {
    return new Map();
  }

  // Restore previously cached data from localStorage
  let map: Map<string, any>;
  try {
    const stored = localStorage.getItem(CACHE_KEY);
    map = stored ? new Map(JSON.parse(stored)) : new Map();
  } catch {
    map = new Map();
  }

  // Before the app unloads, persist the current SWR cache to localStorage
  const save = () => {
    try {
      // Only cache entries that have data (skip errors / loading states)
      const entries = Array.from(map.entries()).filter(
        ([, v]) => v?.data !== undefined
      );
      // Keep cache small — only last 50 keys
      const trimmed = entries.slice(-50);
      localStorage.setItem(CACHE_KEY, JSON.stringify(trimmed));
    } catch {
      // If localStorage is full or unavailable, ignore silently
    }
  };

  window.addEventListener("beforeunload", save);

  return map;
}

export function SWRProvider({ children }: { children: ReactNode }) {
  return (
    <SWRConfig
      value={{
        provider: localStorageProvider,
        revalidateOnFocus: true,          // Silent refresh on tab focus
        revalidateOnReconnect: true,       // Silent refresh on network reconnect
        dedupingInterval: 10000,           // Dedupe identical requests within 10s
        focusThrottleInterval: 30000,      // Throttle focus revalidations to 30s
        errorRetryCount: 3,
        keepPreviousData: true,            // Show stale data while refreshing
      }}
    >
      {children}
    </SWRConfig>
  );
}
