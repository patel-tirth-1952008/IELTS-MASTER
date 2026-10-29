export async function GET() {
  const pubId = process.env.NEXT_PUBLIC_ADSENSE_PUB_ID || "pub-1383528877741193";
  const cleanPubId = pubId.replace("ca-pub-", "").replace("pub-", "");
  
  const adsTxtContent = "google.com, pub-" + cleanPubId + ", DIRECT, f08c47fec0942fa0";

  return new Response(adsTxtContent, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=86400, s-maxage=86400",
    },
  });
}
