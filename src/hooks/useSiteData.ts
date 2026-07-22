"use client";

import { useState, useEffect, useCallback } from "react";
import { getPortfolioData } from "@/lib/firebaseService";

export function useSiteData<T>(key: string, fallback: T): T {
  const [data, setData] = useState<T>(fallback);

  const loadData = useCallback(async () => {
    const all = await getPortfolioData();
    if (all && all[key] !== undefined) {
      setData(all[key] as T);
    }
  }, [key]);

  useEffect(() => {
    loadData();
    const handler = () => loadData();
    window.addEventListener("portfolio-data-changed", handler);
    return () => window.removeEventListener("portfolio-data-changed", handler);
  }, [loadData, loadData]);

  return data;
}

export { notifyDataChange } from "@/lib/firebaseService";
