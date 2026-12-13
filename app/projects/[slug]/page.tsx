import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { projects, profile } from "../../data";
export const generateStaticParams = () =>
  projects.map(({ slug }) => ({ slug }));
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  return {
    title: projects.find((p) => p.slug === slug)?.name + " · " + profile.name,
  };
}
export default async function Study({ params }: Props) {
  const { slug } = await params,
    p = projects.find((q) => q.slug === slug);
  if (!p) notFound();
  return (
    <main className="paper">
      <Link className="textlink" href="/#projects">
        ← Selected work
      </Link>
      <h1>{p.name}</h1>
      <small>{p.role}</small>
      <p>{p.summary}</p>
      <div className="actions">
        {p.repos.map((r) => (
          <a className="textlink" key={r} href={profile.github + "/" + r}>
            {r} ↗
          </a>
        ))}
        {p.live && <a href={p.live}>Live site ↗</a>}
      </div>
      <Image
        src={"/" + slug + ".webp"}
        width={1350}
        height={844}
        alt={p.name + " application"}
      />
      <small>{p.stack.join(" · ")}</small>
      {Object.entries(p.details).map(([k, v], i) => (
        <section key={k}>
          <h3>{k}</h3>
          <p>{v}</p>
          {i === 1 && (
            <svg
              role="img"
              aria-label={p.flow.join(" to ")}
              viewBox="0 0 540 75"
            >
              {p.flow.map((s, j) => (
                <g key={s} transform={"translate(" + j * 140 + " 10)"}>
                  <rect
                    width="115"
                    height="48"
                    rx="9"
                    fill="none"
                    stroke="var(--accent)"
                  />
                  <text
                    x="57"
                    y="29"
                    textAnchor="middle"
                    fontSize="14"
                    fill="currentColor"
                  >
                    {s}
                  </text>
                  {j < 3 && (
                    <path
                      stroke="currentColor"
                      fill="none"
                      d="M115 24H139l-6 -5m6 5l-6 5"
                    />
                  )}
                </g>
              ))}
            </svg>
          )}
        </section>
      ))}
      {p.video && (
        <>
          <h3>Illustrated walkthrough</h3>
          <p>
            Fictional example from the project repository. The video shows
            hospital setup, registration and an itemised bill.
          </p>
          <video controls muted playsInline src={p.video} />
        </>
      )}
      <Link className="btn" href="/#projects">
        All projects
      </Link>
    </main>
  );
}
