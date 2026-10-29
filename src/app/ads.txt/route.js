export async function GET() {
  // Replace pub-0000000000000000 with your real AdSense Publisher ID when approved
  const publisherId = process.env.NEXT_PUBLIC_ADSENSE_PUB_ID || "pub-0000000000000000";
  const content = `google.com, ${publisherId}, DIRECT, f08c47fec0942fa0`;

  return new Response(content, {
    headers: {
      "Content-Type": "text/plain",
      "Cache-Control": "public, max-age=86400, s-maxage=86400",
    },
  });
}
