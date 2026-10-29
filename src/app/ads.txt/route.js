export async function GET() {
  const adsTxtContent = "google.com, pub-1383528877741193, DIRECT, f08c47fec0942fa0";

  return new Response(adsTxtContent, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=86400, s-maxage=86400",
    },
  });
}
