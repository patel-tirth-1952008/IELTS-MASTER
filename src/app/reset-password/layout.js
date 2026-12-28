import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Choose a New Password",
  description: "Set a new password for your IELTS Master account.",
  path: "/reset-password",
  noindex: true,
});

export default function Layout({ children }) {
  return children;
}
