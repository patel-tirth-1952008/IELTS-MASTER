import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Your Results",
  description: "Your latest IELTS practice results and AI band feedback.",
  path: "/results",
  noindex: true,
});

export default function Layout({ children }) {
  return children;
}
