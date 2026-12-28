import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Create a Free Account",
  description: "Create a free IELTS Master account to save scores and get AI feedback on writing and speaking.",
  path: "/register",
  noindex: true,
});

export default function Layout({ children }) {
  return children;
}
