import Link from "next/link";
import { Inbox } from "lucide-react";

export default function EmptyState({
  title = "No data found",
  description = "There are no records matching your request right now.",
  actionHref,
  actionText
}) {
  return (
    <div className="flex flex-col items-center justify-center p-12 text-center bg-slate-900/40 rounded-2xl border border-slate-800 my-6">
      <div className="p-4 bg-slate-800/60 rounded-full text-slate-400 mb-4">
        <Inbox className="w-8 h-8 text-amber-400" />
      </div>
      <h3 className="type-h3 text-white mb-2">{title}</h3>
      <p className="type-body text-slate-400 max-w-md mb-6">{description}</p>
      {actionHref && actionText && (
        <Link
          href={actionHref}
          className="px-5 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold rounded-xl transition"
        >
          {actionText}
        </Link>
      )}
    </div>
  );
}
