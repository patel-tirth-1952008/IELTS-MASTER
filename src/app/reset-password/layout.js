import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Reset Password",
  description: "Set a new password for your IELTS Master account.",
  path: "/reset-password",
  noindex: true,
});

export default function Layout({ children }) {
  return children;
}
