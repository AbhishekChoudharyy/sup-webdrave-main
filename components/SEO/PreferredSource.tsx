"use client";

import React from "react";

export default function PreferredSource({
  theme = "light",
  className = "",
}: {
  theme?: "light" | "dark";
  className?: string;
}) {
  return (
    <div className={`my-6 flex flex-col items-start gap-2 p-4 rounded-2xl border border-primary/20 bg-primary/5 min-h-[72px] ${className}`}>
      <p className="text-xs font-Gilroy text-muted-foreground">
        Love our playbooks? Add SUP as a <strong>Preferred Source on Google</strong> to get our UGC and social marketing strategies first in Google Search and AI Overviews.
      </p>
      <div
        {...{ "google-add-preferred-source-btn": "" }}
        data-theme={theme}
        data-lang="en"
        style={{ minHeight: "36px" }}
      />
    </div>
  );
}
