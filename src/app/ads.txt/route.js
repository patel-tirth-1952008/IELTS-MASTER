import { ADSENSE_PUB } from "@/lib/ads";

export const dynamic = "force-static";

export const GET = () =>
  new Response(`google.com, ${ADSENSE_PUB}, DIRECT, f08c47fec0942fa0\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
