import Link from "next/link";

export const metadata = { title: "Page not found", robots: { index: false, follow: true }, alternates: { canonical: null } };

export default function NotFound() {
  return (
    <div className="page-wrap max-w-2xl py-16">
      <p className="font-bold text-brand">404</p>
      <h1 className="type-h1 mt-1">This page does not exist</h1>
      <p className="mt-3">The address may have changed. These links go to the most used parts of the site.</p>
      <ul className="mt-5 space-y-2">
        {[["/reading", "Reading tests"], ["/listening", "Listening tests"], ["/writing", "Writing tasks"], ["/speaking", "Speaking questions"], ["/guides", "Guides"]].map(([href, label]) => (
          <li key={href}><Link href={href} className="link">{label}</Link></li>
        ))}
      </ul>
      <Link href="/" className="btn-primary mt-7">Go to the home page</Link>
    </div>
  );
}
