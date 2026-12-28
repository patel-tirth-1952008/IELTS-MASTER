import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Your Dashboard",
  description: "Your IELTS practice scores and progress.",
  path: "/dashboard",
  noindex: true,
});

export default function Layout({ children }) {
  return children;
}
