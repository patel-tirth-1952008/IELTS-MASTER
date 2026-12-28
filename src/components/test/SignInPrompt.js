import Link from "next/link";

/** AI marking needs an account, because each check costs us money. */
export default function SignInPrompt({ what }) {
  return (
    <div className="notice">
      <p>AI marking needs a free account, so we can limit misuse. {what} stays in this browser while you sign up.</p>
      <div className="mt-3 flex flex-wrap gap-2">
        <Link href="/register" className="btn-primary">Create a free account</Link>
        <Link href="/login" className="btn-secondary">Sign in</Link>
      </div>
    </div>
  );
}
