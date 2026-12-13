import { profile as p, projects, stats, historyData, skills } from "../data";
import Link from "next/link";
export default function Recruiter() {
  return (
    <main className="paper">
      <Link className="textlink" href="/">
        ← Full portfolio
      </Link>
      <h1>{p.name}</h1>
      <h3>
        {p.role} · {p.company}
      </h3>
      <p>
        {p.summary} {p.location} · {p.status}
      </p>
      <div className="actions">
        <a className="btn primary" download href={p.resume}>
          Download Resume
        </a>
        <a href={"mailto:" + p.email}>{p.email}</a>
        <a href={p.linkedin}>LinkedIn ↗</a>
      </div>
      <h3>Core skills</h3>
      {[
        ...skills.Backend.slice(0, 5),
        "SQL",
        "Redis",
        "AWS",
        "Docker",
        "Angular",
      ].join(" · ")}
      <h3>Experience</h3>
      {historyData.map(([date, name, role, body]) => (
        <p key={name}>
          <strong>{name}</strong> · {role} · {date}
          <br />
          {body.split(". ")[0]}.
        </p>
      ))}
      <h3>Selected work</h3>
      {projects.map((q) => (
        <p key={q.slug}>
          <a href={"/projects/" + q.slug} className="textlink">
            {q.name} ↗
          </a>{" "}
          {q.summary}
        </p>
      ))}
      <h3>Recognition</h3>
      <p>{historyData[0][4]}</p>
      <a href={p.leetcode}>
        {stats.easy + stats.medium + stats.hard} LeetCode
      </a>{" "}
      · {stats.chef} CodeChef · {stats.rank} HackerRank
    </main>
  );
}
