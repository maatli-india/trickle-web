// iOS Universal Links: lets https://<this host>/track/<token>, /r/<rideId>
// (shared rides) and /t/<planId> (shared trips) open the Trickle app when
// it's installed. Without the app the same links open the pages here, which
// still try a trickle:// handoff and show the store buttons.
//
// Read at request time (not build time) so one Docker image serves every
// env: APPLE_TEAM_ID / IOS_BUNDLE_ID are plain runtime env vars.
export const dynamic = "force-dynamic";

export function GET() {
  const teamId = process.env.APPLE_TEAM_ID?.trim() || "LUY43YPR5U";
  const bundleId = process.env.IOS_BUNDLE_ID?.trim() || "com.trickle.maatli";
  return Response.json(
    {
      applinks: {
        apps: [],
        details: [
          {
            appIDs: [`${teamId}.${bundleId}`],
            components: [{ "/": "/track/*" }, { "/": "/r/*" }, { "/": "/t/*" }],
            paths: ["/track/*", "/r/*", "/t/*"],
          },
        ],
      },
    },
    { headers: { "Cache-Control": "public, max-age=3600" } },
  );
}
