import Breadcrumbs from "@/components/Breadcrumbs";

export default function TextPage({ title, updated, children }) {
  return (
    <div className="page-wrap max-w-3xl py-8 sm:py-10">
      <Breadcrumbs trail={[{ label: title }]} />
      <h1 className="type-h1">{title}</h1>
      {updated && <p className="mt-2 text-sm text-muted">Last updated {updated}</p>}
      <div className="prose-page mt-6">{children}</div>
    </div>
  );
}
