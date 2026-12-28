import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Your Result",
  description: "The result of one practice test.",
  path: "/results",
  noindex: true,
});

export default function Layout({ children }) {
  return children;
}
