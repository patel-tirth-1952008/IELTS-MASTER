/** Centered card shared by sign-in, sign-up and password pages. */
export default function AuthCard({ title, intro, error, info, children, footer }) {
  return (
    <div className="page-wrap max-w-lg py-10 sm:py-14">
      <h1 className="type-h1">{title}</h1>
      {intro && <p className="mt-2">{intro}</p>}
      {error && <p role="alert" className="notice-error mt-5">{error}</p>}
      {info && <p role="status" className="notice-good mt-5">{info}</p>}
      <div className="mt-6">{children}</div>
      {footer && <div className="mt-6 border-t border-line pt-5">{footer}</div>}
    </div>
  );
}
