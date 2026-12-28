import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Sign In",
  description: "Sign in to save your IELTS practice scores and get AI feedback.",
  path: "/login",
  noindex: true,
});

export default function Layout({ children }) {
  return children;
}
