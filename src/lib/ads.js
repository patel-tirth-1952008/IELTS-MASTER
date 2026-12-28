// One place for the Google IDs and the rule for where ads may appear.
const PUB = (process.env.NEXT_PUBLIC_ADSENSE_PUB_ID || "pub-1383528877741193").replace(/^ca-/, "");

export const ADSENSE_PUB = PUB;
export const ADSENSE_CLIENT = `ca-${PUB}`;
export const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "G-EBVQCSVX20";

// Google does not allow ads on sign-in, error, thank-you or empty pages, and
// ads inside a running test invite accidental clicks. So ads are limited to
// pages people come to read. In AdSense, exclude the other pages from Auto ads.
const AD_PAGES = [/^\/$/, /^\/guides(\/|$)/, /^\/(reading|writing|listening|speaking|vocab|grammar|practice|mock-test)$/];
export const pageMayShowAds = (path) => AD_PAGES.some((re) => re.test(path ?? ""));
