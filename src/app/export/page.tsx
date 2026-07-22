"use client";

import { useEffect } from "react";

export default function ExportPage() {
  useEffect(() => {
    const result: Record<string, unknown> = {};
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && key.startsWith("portfolio-")) {
        try {
          result[key] = JSON.parse(localStorage.getItem(key) || "");
        } catch {
          result[key] = localStorage.getItem(key);
        }
      }
    }
    const blob = new Blob([JSON.stringify(result)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "portfolio-data.json";
    a.click();
    URL.revokeObjectURL(url);
  }, []);

  return (
    <div className="min-h-screen bg-gray-950 text-white p-8 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-2xl font-bold mb-4">Data Exported!</h1>
        <p className="text-gray-400">File automatically downloaded as <strong>portfolio-data.json</strong></p>
        <p className="text-gray-500 mt-2">File is saved in your Downloads folder.</p>
      </div>
    </div>
  );
}
