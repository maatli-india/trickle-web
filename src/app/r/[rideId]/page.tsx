"use client";

import { useEffect } from "react";
import { useParams } from "next/navigation";
import { AccountPage } from "@/components/account/account-page";
import { StoreButtons } from "@/components/layout/store-buttons";
import { appStoreUrl, playStoreUrl } from "@/lib/app-links";

// Public landing page for a shared ride link (trickle.org.in/r/<rideId>),
// sent by a driver from Ride Details → Share. Same stopgap as /t/<planId>:
// it hands off to trickle://ride/<rideId> (App.js opens Ride Details, where
// the visitor can book a seat) and shows no live ride data, since the ride
// API needs a signed-in user and a public page shouldn't expose the driver.
export default function RideShareLandingPage() {
  const params = useParams<{ rideId?: string | string[] }>();
  const rideId = Array.isArray(params?.rideId) ? params.rideId[0] : params?.rideId;

  useEffect(() => {
    if (!rideId) return;
    window.location.href = `trickle://ride/${rideId}`;
  }, [rideId]);

  return (
    <AccountPage
      eyebrow="Shared ride"
      title="Someone shared a ride with you on Trickle"
      description="If you already have the Trickle app installed, it should be opening now."
    >
      <div className="max-w-2xl space-y-5 text-base leading-7 text-[#62645f]">
        <p>
          Trickle lets you share a car or bike ride with someone already going your way. Open the
          ride in the app to see the route, the driver and the seats left, and book a seat.
        </p>
        {rideId && (
          // Some in-app browsers block the automatic redirect above; a tap
          // always works since it's a real user gesture.
          <a
            href={`trickle://ride/${rideId}`}
            className="inline-block rounded-xl bg-[#183b3a] px-5 py-3 text-sm font-semibold text-white hover:bg-[#285c59]"
          >
            Open in Trickle app
          </a>
        )}
        {appStoreUrl || playStoreUrl ? (
          <>
            <p className="font-semibold text-[#183b3a]">Don&apos;t have the app yet? Get it, then open this link again.</p>
            <StoreButtons />
          </>
        ) : (
          <p className="font-semibold text-[#183b3a]">
            The Trickle app isn&apos;t available on the App Store or Google Play yet. Check back soon.
          </p>
        )}
      </div>
    </AccountPage>
  );
}
