"use client";
import Link from "next/link";
export default function Failure({ reset }: { reset: () => void }) {
  return (
    <main className="paper">
      <h1>Something went wrong.</h1>
      <button className="btn" onClick={reset}>
        Try again
      </button>{" "}
      <Link href="/">Home</Link>
    </main>
  );
}
