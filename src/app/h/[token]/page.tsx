"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowRight,
  Ban,
  CircleCheck,
  Clock,
  KeyRound,
  Link2Off,
  MapPin,
  RefreshCw,
  ShieldAlert,
  Smartphone,
  WifiOff,
} from "lucide-react";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { StoreButtons } from "@/components/layout/store-buttons";
import { appStoreUrl, playStoreUrl } from "@/lib/app-links";
import { getParcelHandover, type ParcelHandover } from "@/services/tracking";

// Public handover page (trickle-web/.../h/<token>), opened by the person
// who hands the parcel to the traveller on a receive request — often not on
// Trickle. Shows where to meet, when, and the 4-digit PICKUP code they give
// the traveller once the parcel is handed over.
// Contract: GET /v1/track/handover/{token}.

const POLL_MS = 20_000;

// Once the parcel is picked up (or the delivery ended) nothing more changes
// for this person — stop polling.
const shouldPoll = (data: ParcelHandover) =>
  data.codeStatus === "available" || data.codeStatus === "not_yet" || data.codeStatus === "none";

// Loose shape check (real tokens are 43-char base64url) so obviously broken
// links don't hit the API at all.
const TOKEN_PATTERN = /^[A-Za-z0-9_-]{16,128}$/;

type LoadState =
  | { kind: "loading" }
  | { kind: "ready"; data: ParcelHandover; stale: boolean }
  | { kind: "not_found" }
  | { kind: "error"; rateLimited: boolean };

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const formatClock = (hours: number, minutes: number) =>
  `${hours % 12 || 12}:${String(minutes).padStart(2, "0")} ${hours >= 12 ? "pm" : "am"}`;

// "2026-11-25 18:30:00" → "25 Nov, 6:30 pm". A trip wall-clock time: built
// from its own parts, with no timezone conversion.
const formatWallClock = (value?: string) => {
  const match = value?.trim().match(/^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})/);
  if (!match) return null;
  const [, , month, day, hours, minutes] = match.map(Number);
  if (month < 1 || month > 12) return null;
  return `${day} ${MONTHS[month - 1]}, ${formatClock(hours, minutes)}`;
};

// RFC3339 instant → the viewer's local time.
const formatInstant = (value?: string) => {
  if (!value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  return `${date.getDate()} ${MONTHS[date.getMonth()]}, ${formatClock(date.getHours(), date.getMinutes())}`;
};

const handedOver = (data: ParcelHandover) => data.codeStatus === "used" || Boolean(data.pickedUpAt);

const statusSummary = (data: ParcelHandover) => {
  const traveller = data.travellerFirstName || "the traveller";
  if (data.status === "cancelled") return "This delivery was cancelled.";
  if (handedOver(data)) return "The parcel has been handed over. You're all done.";
  if (data.codeStatus === "none") return "The pickup code isn't available right now.";
  return `Meet ${capitalise(traveller)} and hand over the parcel.`;
};

// One short sentence for screen readers; only re-announced when it changes.
const announcement = (state: LoadState) => {
  if (state.kind === "not_found") return "This handover link has expired or isn't valid.";
  if (state.kind === "error") return "Couldn't load the handover details.";
  if (state.kind !== "ready") return "";
  const { data } = state;
  const code =
    data.codeStatus === "available" && data.otp ? ` The pickup code is ${data.otp.split("").join(" ")}.` : "";
  return `${statusSummary(data)}${code}`;
};

export default function ParcelHandoverPage() {
  const params = useParams<{ token?: string | string[] }>();
  const rawToken = Array.isArray(params?.token) ? params.token[0] : params?.token;
  const token = rawToken && TOKEN_PATTERN.test(rawToken) ? rawToken : null;

  const [state, setState] = useState<LoadState>({ kind: "loading" });
  // Bumped by "Try again" to restart the fetch/poll loop.
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!token) return;
    let cancelled = false;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let inFlight = false;
    let hasData = false;
    let keepPolling = true;
    let gone = false; // 404 — terminal

    const schedule = () => {
      clearTimeout(timer);
      if (cancelled || gone || !hasData || !keepPolling || document.hidden) return;
      timer = setTimeout(load, POLL_MS);
    };

    async function load() {
      if (inFlight) return;
      inFlight = true;
      try {
        const data = await getParcelHandover(token!);
        if (cancelled) return;
        hasData = true;
        keepPolling = shouldPoll(data);
        setState({ kind: "ready", data, stale: false });
      } catch (error) {
        if (cancelled) return;
        const status = (error as { status?: number }).status;
        if (status === 404) {
          gone = true;
          setState({ kind: "not_found" });
          return;
        }
        // Keep the last good data on screen; only show the error page if
        // there's nothing to show yet (polling stops until "Try again").
        setState((prev) =>
          prev.kind === "ready" ? { ...prev, stale: true } : { kind: "error", rateLimited: status === 429 },
        );
      } finally {
        inFlight = false;
        schedule();
      }
    }

    const onVisibilityChange = () => {
      if (document.hidden) {
        clearTimeout(timer);
      } else if (hasData && keepPolling && !gone) {
        clearTimeout(timer);
        void load();
      }
    };

    void load();
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      cancelled = true;
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [token, attempt]);

  const view: LoadState = token ? state : { kind: "not_found" };

  const retry = () => {
    setState({ kind: "loading" });
    setAttempt((value) => value + 1);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#f6f2eb] text-[#1b1d1c]">
      <SiteHeader />
      <main className="mx-auto w-full max-w-2xl flex-1 px-4 pb-24 pt-8 sm:px-8 sm:pt-12">
        <p className="sr-only" role="status" aria-live="polite">
          {announcement(view)}
        </p>
        {view.kind === "loading" && <LoadingView />}
        {view.kind === "not_found" && (
          <MessageCard
            icon={Link2Off}
            title="Link not available"
            body="This handover link has expired or isn't valid. Ask the person receiving the parcel for a new one."
          />
        )}
        {view.kind === "error" && (
          <MessageCard
            icon={WifiOff}
            title="Couldn't load this handover"
            body={
              view.rateLimited
                ? "Too many requests right now. Please wait a moment and try again."
                : "Check your internet connection and try again."
            }
          >
            <button
              type="button"
              onClick={retry}
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#183b3a] px-5 py-3 text-sm font-semibold text-white hover:bg-[#285c59] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183b3a]"
            >
              <RefreshCw size={16} aria-hidden="true" />
              Try again
            </button>
          </MessageCard>
        )}
        {view.kind === "ready" && <HandoverView data={view.data} stale={view.stale} />}
        {view.kind !== "loading" && <AppSection token={view.kind === "ready" ? token : null} />}
      </main>
      <SiteFooter />
    </div>
  );
}

function LoadingView() {
  return (
    <div aria-busy="true" className="animate-pulse space-y-4">
      <span className="sr-only">Loading handover details…</span>
      <div className="h-4 w-28 rounded bg-[#e6e0d5]" />
      <div className="h-9 w-3/4 rounded bg-[#e6e0d5]" />
      <div className="h-5 w-1/2 rounded bg-[#e6e0d5]" />
      <div className="mt-6 h-44 rounded-2xl bg-[#e6e0d5]" />
      <div className="h-24 rounded-2xl bg-[#e6e0d5]" />
    </div>
  );
}

function MessageCard({
  icon: Icon,
  title,
  body,
  children,
}: {
  icon: React.ComponentType<{ size?: number; "aria-hidden"?: boolean }>;
  title: string;
  body: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-[#ded8ce] bg-white px-6 py-10 text-center shadow-[0_20px_40px_-28px_rgba(24,59,58,0.2)]">
      <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-[#fff0eb] text-[#e85b43]">
        <Icon size={24} aria-hidden={true} />
      </span>
      <h1 className="mt-5 text-xl font-semibold text-[#183b3a]">{title}</h1>
      <p className="mx-auto mt-2 max-w-sm text-base leading-7 text-[#62645f]">{body}</p>
      {children}
    </div>
  );
}

function HandoverView({ data, stale }: { data: ParcelHandover; stale: boolean }) {
  const traveller = capitalise(data.travellerFirstName || "the traveller");
  const requester = data.requesterFirstName || "a Trickle user";
  const plannedDeparture = formatWallClock(data.plannedDeparture);
  const done = handedOver(data);

  return (
    <div className="space-y-5">
      <header>
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#e85b43]">Parcel handover</p>
        <h1 className="mt-2 text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-4xl">
          {done ? "Handed over — thank you!" : `Hand the parcel to ${traveller}`}
        </h1>
        {data.fromCity && data.toCity && (
          <p className="mt-2 flex flex-wrap items-center gap-x-2 text-base font-medium text-[#183b3a]">
            <span>{data.fromCity}</span>
            <ArrowRight size={16} aria-hidden="true" />
            <span className="sr-only">to</span>
            <span>{data.toCity}</span>
          </p>
        )}
        <p className="mt-1 text-sm text-[#62645f]">
          Arranged by {capitalise(requester)} on Trickle — {traveller} carries it the rest of the way.
        </p>
      </header>

      {stale && (
        <p className="flex items-center gap-2 rounded-xl bg-[#faeeda] px-4 py-2.5 text-sm text-[#7a5310]">
          <WifiOff size={16} aria-hidden="true" />
          Couldn&apos;t refresh — showing the last update. We&apos;ll keep trying.
        </p>
      )}

      {data.status === "cancelled" ? (
        <div className="flex items-start gap-3 rounded-2xl border border-[#ded8ce] bg-[#efece6] px-4 py-3.5 text-base font-medium text-[#4a4c48]">
          <Ban size={20} className="mt-0.5 shrink-0" aria-hidden="true" />
          <p>This delivery was cancelled. Nothing more to do — you can keep the parcel.</p>
        </div>
      ) : done ? (
        <div className="flex items-start gap-3 rounded-2xl border border-[#cfe3d9] bg-[#e3efe9] px-4 py-3.5 text-base font-medium text-[#285c59]">
          <CircleCheck size={20} className="mt-0.5 shrink-0" aria-hidden="true" />
          <p>
            {traveller} has the parcel{formatInstant(data.pickedUpAt) ? ` (picked up ${formatInstant(data.pickedUpAt)})` : ""}.
            You&apos;re all done.
          </p>
        </div>
      ) : (
        <>
          <MeetingCard data={data} plannedDeparture={plannedDeparture} traveller={traveller} />
          <CodeCard data={data} traveller={traveller} />
        </>
      )}

      {!done && data.status !== "cancelled" && <Faq traveller={traveller} />}
    </div>
  );
}

function MeetingCard({
  data,
  plannedDeparture,
  traveller,
}: {
  data: ParcelHandover;
  plannedDeparture: string | null;
  traveller: string;
}) {
  return (
    <section
      aria-labelledby="meet-heading"
      className="rounded-2xl border border-[#ded8ce] bg-white px-5 py-5 sm:px-8 sm:py-6"
    >
      <h2 id="meet-heading" className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.16em] text-[#62645f]">
        <MapPin size={16} aria-hidden="true" />
        Where &amp; when
      </h2>
      <p className="mt-3 text-lg font-semibold text-[#1b1d1c]">
        {data.meetingPoint || `${traveller} will confirm the exact meeting point with you.`}
      </p>
      {plannedDeparture && (
        <p className="mt-1 flex items-center gap-2 text-base text-[#62645f]">
          <Clock size={16} aria-hidden="true" />
          Before {traveller} leaves — planned departure {plannedDeparture}
        </p>
      )}
    </section>
  );
}

function CodeCard({ data, traveller }: { data: ParcelHandover; traveller: string }) {
  if (data.codeStatus === "available" && data.otp) {
    const digits = data.otp.split("");
    return (
      <section
        aria-labelledby="code-heading"
        className="overflow-hidden rounded-2xl bg-[#183b3a] text-white shadow-[0_24px_48px_-28px_rgba(24,59,58,0.6)]"
      >
        <div className="px-5 pb-6 pt-5 sm:px-8 sm:pb-8 sm:pt-6">
          <h2 id="code-heading" className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.16em] text-[#c5d4ce]">
            <KeyRound size={16} aria-hidden="true" />
            Pickup code
          </h2>
          <p className="mt-4 flex justify-center gap-2.5 sm:gap-4">
            <span className="sr-only">Pickup code: {digits.join(" ")}</span>
            {digits.map((digit, index) => (
              <span
                key={index}
                aria-hidden="true"
                className="grid h-20 w-16 place-items-center rounded-xl bg-white/10 font-mono text-5xl font-semibold tabular-nums ring-1 ring-white/20 sm:h-24 sm:w-20 sm:text-6xl"
              >
                {digit}
              </span>
            ))}
          </p>
        </div>
        <p className="bg-[#e85b43] px-5 py-3.5 text-center text-base font-semibold leading-6 sm:px-8">
          Give {traveller} this code only as you hand over the parcel.
        </p>
      </section>
    );
  }

  // "none" (e.g. a safety review) or anything unknown: say the code is on
  // hold rather than showing an empty card.
  return (
    <section
      aria-labelledby="code-heading"
      className="rounded-2xl border border-[#ded8ce] bg-white px-5 py-5 sm:px-8 sm:py-6"
    >
      <h2 id="code-heading" className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.16em] text-[#62645f]">
        <KeyRound size={16} aria-hidden="true" />
        Pickup code
      </h2>
      <div className="mt-4 flex items-start gap-3">
        <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#fff0eb] text-[#e85b43]">
          <ShieldAlert size={22} aria-hidden="true" />
        </span>
        <p className="text-base leading-7 text-[#1b1d1c]">
          The pickup code isn&apos;t available right now. Check back shortly, or ask the person who sent you this link.
        </p>
      </div>
    </section>
  );
}

function Faq({ traveller }: { traveller: string }) {
  const items = [
    {
      q: "What is the pickup code?",
      a: <>A 4-digit code that confirms {traveller} collected the parcel from you.</>,
    },
    {
      q: "How do I use it?",
      a: <>Meet {traveller}, hand over the parcel, then tell them the code. They enter it in the app and you&apos;re done — no app needed on your side.</>,
    },
    {
      q: "What if there's a problem?",
      a: (
        <>
          Never share the code before the parcel changes hands. If something&apos;s wrong,{" "}
          <Link href="/support" className="font-semibold text-[#183b3a] underline underline-offset-2 hover:text-[#285c59]">
            contact Trickle support
          </Link>
          .
        </>
      ),
    },
  ];
  return (
    <section aria-labelledby="faq-heading" className="pt-4">
      <h2 id="faq-heading" className="text-xl font-semibold tracking-[-0.02em] text-[#183b3a]">
        What is this code?
      </h2>
      <dl className="mt-4 divide-y divide-[#ded8ce] border-y border-[#ded8ce]">
        {items.map((item) => (
          <div key={item.q} className="py-4">
            <dt className="text-base font-semibold text-[#1b1d1c]">{item.q}</dt>
            <dd className="mt-1 text-base leading-7 text-[#62645f]">{item.a}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function AppSection({ token }: { token: string | null }) {
  const storesLive = Boolean(appStoreUrl || playStoreUrl);
  return (
    <section aria-labelledby="app-heading" className="mt-10 rounded-2xl bg-[#ebe5da] px-5 py-6 sm:px-8">
      <h2 id="app-heading" className="text-lg font-semibold text-[#183b3a]">
        {token ? "Have the Trickle app?" : "Get the Trickle app"}
      </h2>
      {token && (
        // A tap, never an automatic redirect: the page must work for people
        // without the app, and in-app browsers block scripted scheme jumps.
        <a
          href={`trickle://handover/${encodeURIComponent(token)}`}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[#183b3a] px-5 py-3.5 text-base font-semibold text-white hover:bg-[#285c59] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183b3a] sm:w-auto sm:inline-flex"
        >
          <Smartphone size={18} aria-hidden="true" />
          Open in the Trickle app
        </a>
      )}
      {storesLive ? (
        <>
          <p className="mt-5 text-sm text-[#62645f]">Don&apos;t have it yet? Send parcels with travellers already heading your way.</p>
          <StoreButtons className="mt-3" />
        </>
      ) : (
        <p className="mt-4 text-sm text-[#62645f]">
          The Trickle app is coming soon to the App Store and Google Play.
        </p>
      )}
    </section>
  );
}

const capitalise = (value: string) => value.charAt(0).toUpperCase() + value.slice(1);
