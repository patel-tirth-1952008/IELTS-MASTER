import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Your Account",
  description: "Change your details, password and privacy settings, or delete your account.",
  path: "/account",
  noindex: true,
});

export default function Layout({ children }) {
  return children;
}
