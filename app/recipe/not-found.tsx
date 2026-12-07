import Link from "next/link";

export default function NotFound() {
  return (
    <main>
      <h1>404 — Recipe not found</h1>
      <p>We couldn’t find the bite you were looking for.</p>
      <Link href="/">← Back to all recipes</Link>
    </main>
  );
}