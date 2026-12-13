"use client";
import { useEffect, useState, useRef } from "react";
import {
  FaJava,
  FaAws,
  FaAngular,
  FaDatabase,
  FaGitAlt,
  FaCode,
  FaDocker,
  FaGithub,
  FaReact,
} from "react-icons/fa";
import {
  SiSpringboot,
  SiHibernate,
  SiMysql,
  SiJavascript,
  SiPostgresql,
  SiRedis,
  SiTypescript,
  SiNginx,
  SiTailwindcss,
} from "react-icons/si";
import { motion, useInView, useReducedMotion, animate } from "motion/react";
import dynamic from "next/dynamic";
import { profile, stats } from "./data";
import days from "./activity.json";
const Scene = dynamic(() => import("./Scene"), {
  ssr: false,
  loading: () => <p>Loading geometry…</p>,
});
const logos: Record<string, typeof FaJava> = {
  Java: FaJava,
  Angular: FaAngular,
  AWS: FaAws,
  Git: FaGitAlt,
  GitHub: FaGithub,
  React: FaReact,
  MySQL: SiMysql,
  PostgreSQL: SiPostgresql,
  Redis: SiRedis,
  Hibernate: SiHibernate,
  JavaScript: SiJavascript,
  TypeScript: SiTypescript,
  "Tailwind CSS": SiTailwindcss,
  Oracle: FaDatabase,
  Docker: FaDocker,
  Nginx: SiNginx,
};
export function Skills({ groups }: { groups: Record<string, string[]> }) {
  const [group, select] = useState("Backend");
  return (
    <>
      <div className="tabs">
        {Object.keys(groups).map((s) => (
          <button key={s} aria-pressed={s === group} onClick={() => select(s)}>
            {s}
          </button>
        ))}
      </div>
      <div className="tiles">
        {groups[group].map((s) => {
          const Logo =
            logos[s] || (s.startsWith("Spring") ? SiSpringboot : FaCode);
          return (
            <div key={s}>
              <Logo />
              {s}
            </div>
          );
        })}
      </div>
    </>
  );
}
function Count({ n }: { n: number }) {
  const ref = useRef<HTMLSpanElement>(null),
    seen = useInView(ref, { once: true }),
    reduce = useReducedMotion();
  useEffect(() => {
    if (!seen || reduce) return;
    const node = ref.current!;
    const control = animate(0, n, {
      duration: 0.8,
      onUpdate: (v) => (node.textContent = String(Math.round(v))),
    });
    return () => control.stop();
  }, [seen, reduce, n]);
  return <span ref={ref}>{n}</span>;
}
export function Dashboard() {
  const [info, set] = useState(stats),
    [state, status] = useState("Updating counts…"),
    [day, inspect] = useState("");
  useEffect(() => {
    fetch("/api/stats")
      .then((r) => r.json())
      .then((v) => {
        set(v);
        status(v.date);
      })
      .catch(() => status("Snapshot · " + stats.date));
  }, []);
  return (
    <aside>
      <h3>Coding activity</h3>
      <small>{state}</small>
      <div className="metrics">
        <a href={profile.github}>
          <Count n={info.repos} /> Public repos ↗
        </a>
        <a href={profile.leetcode}>
          <Count n={info.easy + info.medium + info.hard} /> LeetCode ↗
        </a>
        <div>
          <span>{stats.chef}</span>CodeChef
        </div>
        <div>
          <span>{stats.rank}</span>HackerRank
        </div>
      </div>
      <p>
        LeetCode · {info.easy} easy / {info.medium} medium / {info.hard} hard
      </p>
      <div className="gridScroll">
        <div className="calendar">
          {days.map(([date, n]) => (
            <button
              key={date}
              aria-label={date + " · " + n + " contributions"}
              onFocus={() => inspect(date + " · " + n + " contributions")}
              onPointerEnter={() =>
                inspect(date + " · " + n + " contributions")
              }
              onClick={() => inspect(date + " · " + n + " contributions")}
              tabIndex={-1}
              style={{ opacity: n ? Math.min(1, 0.25 + Number(n) / 14) : 0.09 }}
            />
          ))}
        </div>
      </div>
      <small>
        GitHub through {stats.date} ·{" "}
        {day || days.reduce((a, b) => a + Number(b[1]), 0) + " contributions"}
      </small>
      <details>
        <summary>Daily counts and sources</summary>
        <p>
          GitHub contribution calendar and LeetCode submission totals. CodeChef
          and HackerRank figures come from my résumé.
        </p>
        <select
          aria-label="Daily activity"
          onChange={(e) => inspect(e.target.value)}
        >
          {days.map(([date, n]) => (
            <option key={date}>
              {date} · {n} contributions
            </option>
          ))}
        </select>
      </details>
    </aside>
  );
}
const nodes = [
  ["Client", "The browser sends GET /api/courses/42 with a bearer token."],
  ["API Gateway", "The gateway routes the request to the course API."],
  [
    "Authentication",
    "The service checks the token and permission to read this course.",
  ],
  [
    "Spring Boot",
    "A controller validates the ID and calls the course service.",
  ],
  [
    "Cache",
    "Redis has no entry for course:42. The service falls back to storage.",
  ],
  [
    "Database",
    "A repository fetches the course by ID and the service caches the result.",
  ],
  ["Response", "200 OK · The browser receives JSON for course 42."],
];
const tabs = ["Behind the Interface", "Sorting lab", "3D geometry", "Terminal"];
export function Playground({ terminal }: { terminal: () => void }) {
  const [tab, select] = useState(0);
  return (
    <>
      <div className="tabs">
        {tabs.map((s, i) => (
          <button
            key={s}
            aria-pressed={i === tab}
            onClick={() => (i === 3 ? terminal() : select(i))}
          >
            {s}
          </button>
        ))}
      </div>
      <aside className="lab">
        <small>Interactive demonstration / 0{tab + 1}</small>
        <h3>{tabs[tab]}</h3>
        {tab === 0 ? <Pipeline /> : tab === 1 ? <Sort /> : <Scene />}
      </aside>
    </>
  );
}
function Pipeline() {
  const [active, set] = useState(0),
    [running, run] = useState(false),
    reduce = useReducedMotion();
  useEffect(() => {
    if (!running) return;
    const id = setTimeout(
      () => {
        if (active === 6) run(false);
        else set(active + 1);
      },
      reduce ? 150 : 750,
    );
    return () => clearTimeout(id);
  }, [active, running, reduce]);
  return (
    <>
      <div className="nodes">
        {nodes.map(([s, d], i) => (
          <button
            aria-label={s}
            title={d}
            aria-pressed={i === active}
            key={s}
            onClick={() => {
              run(false);
              set(i);
            }}
          >
            {active === i && (
              <motion.i layoutId={reduce ? undefined : "packet"} />
            )}
            {s}
          </button>
        ))}
      </div>
      <p aria-live="polite">{nodes[active][1]}</p>
      <button
        disabled={running}
        className="btn primary"
        onClick={() => {
          set(0);
          run(true);
        }}
      >
        {running ? "Sending…" : "Send Request"}
      </button>
    </>
  );
}
function Sort() {
  const [values, set] = useState([4, 10, 2, 8, 5, 7, 3, 9, 1, 6]),
    [step, update] = useState(-1),
    [speed, change] = useState(140);
  useEffect(() => {
    if (step < 0 || step >= 90) return;
    const id = setTimeout(() => {
      const k = step % 9,
        a = [...values];
      if (a[k] > a[k + 1]) [a[k], a[k + 1]] = [a[k + 1], a[k]];
      set(a);
      update(step + 1);
    }, speed);
    return () => clearTimeout(id);
  }, [values, step, speed]);
  return (
    <>
      <p>
        Bubble sort · Compare adjacent bars and swap them if the left one is
        taller.
      </p>
      <div className="bars">
        {values.map((v, i) => (
          <div
            key={i}
            style={{
              height: v * 10 + "%",
              background:
                i === step % 9 && step < 90 ? "var(--ink)" : "var(--accent)",
            }}
          >
            {v}
          </div>
        ))}
      </div>
      <div className="actions">
        <button
          className="btn"
          onClick={() => {
            set(
              values
                .map((v) => ({ v, k: Math.random() }))
                .sort((a, b) => a.k - b.k)
                .map((x) => x.v),
            );
            update(-1);
          }}
        >
          Shuffle
        </button>
        <button
          className="btn primary"
          disabled={step >= 0 && step < 90}
          onClick={() => update(0)}
        >
          {step === 90 ? "Sorted · Replay" : step < 0 ? "Sort" : "Sorting…"}
        </button>
        <label>
          Delay {speed} ms
          <input
            type="range"
            min={25}
            max={300}
            value={speed}
            onChange={(e) => change(+e.target.value)}
          />
        </label>
      </div>
    </>
  );
}
