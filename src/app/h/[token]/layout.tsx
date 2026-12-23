import type { Metadata } from "next";
import type { ReactNode } from "react";

// The handover token in the URL is a secret (it reveals the pickup code),
// so these pages are never indexed, cached, or leaked via Referer. The same
// rules are also sent as HTTP headers from next.config.ts.
export const metadata: Metadata = {
  title: "Hand over a parcel | Trickle",
  description: "See where to meet the traveller and the pickup code.",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

// Never prerendered or cached: every request renders fresh.
export const dynamic = "force-dynamic";

export default function HandoverLayout({ children }: { children: ReactNode }) {
  return children;
}
