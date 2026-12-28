import Link from "next/link";

export default function Logo() {
  return (
    <Link href="/" className="flex shrink-0 items-center gap-2.5 font-bold text-ink" aria-label="IELTS Master home">
      <svg viewBox="0 0 32 32" className="h-8 w-8" aria-hidden="true">
        <rect width="32" height="32" rx="7" fill="#F59E0B" />
        <path d="M7 22.5V18h4.5v4.5zM13.75 22.5V13.5h4.5v9zM20.5 22.5V9H25v13.5z" fill="#0F172A" />
      </svg>
      <span className="text-lg">IELTS Master</span>
    </Link>
  );
}
