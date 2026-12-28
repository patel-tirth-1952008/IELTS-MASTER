import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Forgot Password",
  description: "Request a secure link to reset your IELTS Master password.",
  path: "/forgot-password",
  noindex: true,
});

export default function Layout({ children }) {
  return children;
}
