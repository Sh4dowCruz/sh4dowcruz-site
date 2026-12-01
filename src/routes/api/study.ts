import { createFileRoute } from "@tanstack/react-router";
// Study is turned off for now, so the site makes no Claude API calls.
// To turn it back on: restore the studyResponse import and handler below, and the Study link and route in
// src/site/markup.ts and public/site/site.js (search for "Study is turned off").
// import { studyResponse } from "@/lib/site-api.server";

export const Route = createFileRoute("/api/study")({
  server: {
    handlers: {
      // POST: ({ request }) => studyResponse(request),
      POST: () =>
        new Response(JSON.stringify({ error: "Study is turned off for now." }), {
          status: 410,
          headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
        }),
    },
  },
});
