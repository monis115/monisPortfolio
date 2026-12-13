import Link from "next/link";
export default function Missing() {
  return (
    <main className="paper">
      <h1>404</h1>
      <p>This page does not exist.</p>
      <Link href="/" className="btn">
        Back home
      </Link>
    </main>
  );
}
