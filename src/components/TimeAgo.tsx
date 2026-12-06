"use client";

import { useEffect, useState } from "react";
import { timeAgo } from "@/lib/timeAgo";

// Shows "5m", "3h"... and keeps it fresh every 30 seconds.
// The clock is read only in the browser (inside useEffect), never during the server build.
export default function TimeAgo({ date }: { date: string }) {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    const update = () => setNow(Date.now());
    const first = setTimeout(update, 0);
    const timer = setInterval(update, 30_000);
    return () => {
      clearTimeout(first);
      clearInterval(timer);
    };
  }, []);

  return <span suppressHydrationWarning>{now === null ? "" : timeAgo(date, now)}</span>;
}
