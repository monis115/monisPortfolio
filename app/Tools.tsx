import { useEffect, useRef, useState } from "react";
import { X, ArrowUp } from "lucide-react";
import {
  links,
  sections,
  projects,
  faq,
  stats,
  historyData,
  profile,
} from "./data";
const targets: Record<string, string> = {
  ...Object.fromEntries(sections.map((s) => [s, "#" + s.toLowerCase()])),
  ...links,
  ...Object.fromEntries(projects.map((p) => [p.name, "/projects/" + p.slug])),
  "Recruiter mode": "/recruiter",
};
const answers: Record<string, string> = {
  about: profile.summary,
  whoami: profile.name + " · " + profile.role,
  experience: historyData
    .slice(0, 3)
    .map((x) => x.slice(0, 3).join(" · "))
    .join("\n"),
  skills: faq["What are his skills?"],
  projects: faq["What projects has he built?"],
  education: faq["Where did he study?"],
  achievements:
    stats.rank + " HackerRank · " + stats.chef + " CodeChef · TCS GEM awards",
  github: links.GitHub,
  linkedin: links.LinkedIn,
  resume: links.Resume,
  contact: links.Email,
  theme: "Theme switched.",
  clear: "",
  sudo: "Nice try. Read-only shell.",
};
answers.help = [
  "help",
  ...Object.keys(answers).filter((s) => s !== "sudo"),
].join("  ");
export default function Tools({
  tool,
  setTool,
  theme,
}: {
  tool: string;
  setTool: (s: string) => void;
  theme: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null),
    log = useRef<HTMLDivElement>(null);
  const chat = tool === "Ask Monis",
    cmd = tool === "Commands";
  const [input, write] = useState(""),
    [busy, wait] = useState(false),
    [lines, set] = useState<string[]>([
      chat
        ? "Ask about my projects, career or technical skills."
        : "monis@portfolio ~ $ help\n" + answers.help,
    ]);
  const history = useRef<string[]>([]),
    index = useRef(0);
  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    dialog.querySelector("input")?.focus();
    return () => dialog.close();
  }, []);
  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [lines]);
  const options = [
    ...Object.keys(targets),
    "Terminal",
    "Ask Monis",
    "Toggle theme",
  ].filter((k) => k.toLowerCase().includes(input.toLowerCase()));
  async function send(q: string) {
    if (busy) return;
    write("");
    if (cmd) {
      const key = options[0];
      if (key) ref.current?.querySelector<HTMLElement>(".options>*")?.click();
      return;
    }
    if (!q.trim()) return;
    if (!chat) {
      const k = q.trim().toLowerCase();
      history.current.push(q);
      index.current = history.current.length;
      if (k === "theme") theme();
      set(
        k === "clear"
          ? []
          : [
              ...lines,
              "$ " + q,
              Object.hasOwn(answers, k)
                ? answers[k]
                : "Unknown command. Type help.",
            ],
      );
      return;
    }
    wait(true);
    const base = [...lines, "You · " + q];
    set([...base, "…"]);
    try {
      const r = await fetch("/api/ask", {
        method: "POST",
        body: JSON.stringify({ message: q }),
      });
      if (!r.ok || !r.body) throw Error();
      const reader = r.body.pipeThrough(new TextDecoderStream()).getReader();
      let reply = "";
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        reply += value;
        set([...base, reply]);
      }
    } catch {
      set([
        ...base,
        "Unable to answer right now. Try again in a minute or email " +
          profile.email,
      ]);
    } finally {
      wait(false);
    }
  }
  return (
    <dialog
      ref={ref}
      aria-label={tool}
      onCancel={() => setTool("")}
      onClick={(e) => {
        if (e.currentTarget === e.target) setTool("");
      }}
    >
      <div className="dialog">
        <div className="flex justify-between">
          <strong>{tool}</strong>
          <button aria-label="Close" onClick={() => setTool("")}>
            <X />
          </button>
        </div>
        {!cmd && (
          <div className={chat ? "chat" : "terminal"} ref={log} role="log">
            {lines.map((s, i) => (
              <div key={i}>
                {Object.values(links).includes(s) ? (
                  <a
                    className="textlink"
                    href={s}
                    download={s === links.Resume}
                  >
                    {s}
                  </a>
                ) : (
                  s
                )}
              </div>
            ))}
          </div>
        )}
        {chat && (
          <div className="tabs">
            {Object.keys(faq)
              .slice(2, 6)
              .map((s) => (
                <button key={s} disabled={busy} onClick={() => send(s)}>
                  {s}
                </button>
              ))}
          </div>
        )}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            send(input);
          }}
          className="flex gap-2"
        >
          <input
            aria-label={tool}
            maxLength={400}
            placeholder={
              cmd
                ? "Search sections and actions"
                : chat
                  ? "Ask a question…"
                  : "$ type a command"
            }
            value={input}
            onChange={(e) => write(e.target.value)}
            onKeyDown={(e) => {
              if (chat || cmd) return;
              if (e.key === "Tab" && input) {
                const match = Object.keys(answers).find(
                  (k) => k.startsWith(input) && k !== input,
                );
                if (match) {
                  e.preventDefault();
                  write(match);
                }
              }
              if (["ArrowUp", "ArrowDown"].includes(e.key)) {
                e.preventDefault();
                index.current = Math.max(
                  0,
                  Math.min(
                    history.current.length,
                    index.current + (e.key === "ArrowUp" ? -1 : 1),
                  ),
                );
                write(history.current[index.current] || "");
              }
            }}
          />
          <button aria-label="Submit" disabled={busy}>
            <ArrowUp />
          </button>
        </form>
        {cmd && (
          <div className="options">
            {options.map((s) =>
              targets[s] ? (
                <a
                  key={s}
                  download={s === "Resume"}
                  onClick={() => setTool("")}
                  href={targets[s]}
                >
                  {s}
                </a>
              ) : (
                <button
                  key={s}
                  onClick={() => {
                    if (s === "Toggle theme") {
                      theme();
                      setTool("");
                    } else setTool(s);
                  }}
                >
                  {s}
                </button>
              ),
            )}
            {!options.length && "No matches"}
          </div>
        )}
      </div>
    </dialog>
  );
}
