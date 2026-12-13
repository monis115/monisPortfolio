"use client";
import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  ArrowDown,
  Download,
  Menu,
  X,
  Sun,
  Moon,
  Terminal,
  Mail,
  Sparkles,
  Volume2,
  VolumeX,
  Mouse,
  Copy,
  BriefcaseBusiness,
  Command,
} from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import {
  profile as p,
  sections,
  historyData,
  projects,
  skills,
  links,
} from "./data";
import { Dashboard, Skills, Playground } from "./Labs";
import Tools from "./Tools";
import { motion, useReducedMotion } from "motion/react";

function Stack() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const art = ref.current!;
    function move(e: PointerEvent) {
      if (e.pointerType !== "mouse") return;
      art.style.setProperty("--x", String(e.clientX / innerWidth - 0.5));
      art.style.setProperty("--y", String(e.clientY / innerHeight - 0.5));
    }
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);
  return (
    <div className="art" ref={ref} aria-hidden>
      <link
        rel="preload"
        href="/mobile.webp"
        media="(max-width: 920px)"
        as="image"
        fetchPriority="high"
      />
      <div className="board">
        {["circuit", "plate0", "plate1", "plate2"].map((id, i) => (
          <picture key={id}>
            <source
              media="(max-width: 920px)"
              srcSet={
                i === 0
                  ? "/mobile.webp"
                  : "data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs="
              }
            />
            <Image
              src={"/" + id + ".webp"}
              alt=""
              width={1800}
              height={1600}
              loading="eager"
              fetchPriority="high"
              unoptimized
              style={{ "--z": i } as React.CSSProperties}
            />
          </picture>
        ))}
      </div>
    </div>
  );
}
export default function Portfolio() {
  const [active, setActive] = useState("Home"),
    [menu, setMenu] = useState(false),
    [tool, setTool] = useState(""),
    [sound, setSound] = useState(false),
    [filter, setFilter] = useState("All"),
    [skip, setSkip] = useState(false);
  const reduced = useReducedMotion();
  function theme() {
    const root = document.documentElement;
    root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
    try {
      localStorage.theme = root.dataset.theme;
    } catch {}
  }
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (e.key === "Escape") setMenu(false);
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setTool("Commands");
      }
      if (
        e.key === "\x60" &&
        !/INPUT|TEXTAREA/.test((e.target as HTMLElement).tagName)
      ) {
        e.preventDefault();
        setTool("Terminal");
      }
    }
    function magnet(e: PointerEvent) {
      const el = (e.target as Element).closest<HTMLElement>(".btn");
      if (!el) return;
      const rect = el.getBoundingClientRect();
      el.style.setProperty(
        "--dx",
        (e.clientX - rect.left - rect.width / 2) * 0.075 + "px",
      );
      el.style.setProperty(
        "--dy",
        (e.clientY - rect.top - rect.height / 2) * 0.18 + "px",
      );
    }
    function reset(e: PointerEvent) {
      const el = (e.target as Element).closest<HTMLElement>(".btn");
      el?.style.removeProperty("--dx");
      el?.style.removeProperty("--dy");
    }
    document.addEventListener("pointermove", magnet);
    document.addEventListener("pointerout", reset);
    function scroll() {
      const y = scrollY / (document.documentElement.scrollHeight - innerHeight);
      document.documentElement.style.setProperty("--progress", String(y));
      document.documentElement.style.setProperty(
        "--lift",
        String(Math.min(scrollY / innerHeight, 1)),
      );
      setActive(
        y > 0.99
          ? "Contact"
          : sections
              .filter(
                (id) =>
                  document
                    .getElementById(id.toLowerCase())!
                    .getBoundingClientRect().top <
                  innerHeight * 0.4,
              )
              .pop() || "Home",
      );
    }
    scroll();
    window.addEventListener("keydown", key);
    window.addEventListener("scroll", scroll);
    return () => {
      document.removeEventListener("pointermove", magnet);
      document.removeEventListener("pointerout", reset);
      window.removeEventListener("keydown", key);
      window.removeEventListener("scroll", scroll);
    };
  }, []);
  useEffect(() => {
    if (reduced !== false) return;
    let dead = false,
      cleanup = () => {};
    Promise.all([
      import("gsap"),
      import("gsap/ScrollTrigger"),
      import("lenis"),
    ]).then(([{ gsap }, { ScrollTrigger }, { default: Lenis }]) => {
      if (dead) return;
      gsap.registerPlugin(ScrollTrigger);
      const lenis = new Lenis({
        autoRaf: true,
        anchors: true,
        prevent: (el) => el.tagName === "DIALOG",
      });
      lenis.on("scroll", ScrollTrigger.update);
      const ctx = gsap.context(() => {
        gsap.utils
          .toArray<HTMLElement>(".chapter h2,.timeline details")
          .forEach((el) =>
            gsap.from(el, {
              y: 28,

              duration: 0.6,
              scrollTrigger: { trigger: el, start: "top 96%" },
            }),
          );
        gsap.to(".portrait", {
          yPercent: 7,
          scrollTrigger: { trigger: "#about", scrub: true },
        });
      });
      cleanup = () => {
        ctx.revert();
        lenis.destroy();
      };
    });
    return () => {
      dead = true;
      cleanup();
    };
  }, [reduced]);
  useEffect(() => {
    if (!sound) return;
    let ctx: AudioContext | undefined;
    function tap(e: MouseEvent) {
      if (!(e.target as Element).closest("a,button,summary")) return;
      ctx ??= new AudioContext();
      const wave = ctx.createOscillator(),
        g = ctx.createGain();
      wave.frequency.value = 630;
      g.gain.value = 0.024;
      g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.07);
      wave.connect(g).connect(ctx.destination);
      wave.start();
      wave.stop(ctx.currentTime + 0.08);
    }
    document.addEventListener("click", tap);
    return () => {
      document.removeEventListener("click", tap);
      ctx?.close();
    };
  }, [sound]);
  return (
    <>
      <a className="skip" href="#home" onClick={() => setSkip(true)}>
        Skip intro
      </a>
      <header>
        <div className="bar wrap">
          <a href="#home" aria-label="Monis Raza home" className="logo">
            MR<span>.</span>
          </a>
          <nav className={menu ? "open" : ""}>
            {sections.map((s) => (
              <a
                href={"#" + s.toLowerCase()}
                aria-current={active === s ? "location" : undefined}
                onClick={() => setMenu(false)}
                key={s}
              >
                {s}
              </a>
            ))}
            <a className="mobile" href="/recruiter">
              Recruiter mode
            </a>
            <a className="mobile" download href={p.resume}>
              Resume
            </a>
          </nav>
          <div className="flex items-center gap-4">
            <a
              className="resumeIcon"
              href={p.resume}
              download
              title="Download resume"
              aria-label="Download PDF"
            >
              <Download />
            </a>
            <button aria-label="Toggle theme" onClick={theme} className="theme">
              <Sun />
              <Moon />
            </button>
            <a href="#contact" className="talk" onClick={() => setMenu(false)}>
              Let’s Talk <ArrowUpRight />
            </a>
            <button
              className="mobile"
              aria-expanded={menu}
              aria-label="Navigation menu"
              onClick={() => setMenu(!menu)}
            >
              {menu ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>
      <main onPointerDown={() => setSkip(true)}>
        <section id="home" className={"hero " + (skip ? "skipIntro" : "")}>
          <div className="wrap stage">
            <div className="copy">
              <div className="status">
                <i />
                {p.status}
              </div>
              <h1>
                {p.name}
                <span>.</span>
              </h1>
              <div className="role">
                {p.role}
                <b />
              </div>
              <p>
                I build reliable backend systems at <strong>{p.company}</strong>{" "}
                and run <strong>ZorixLab</strong>, my software studio.
              </p>
              <div className="actions">
                <a className="btn primary" href="#projects">
                  View My Work <ArrowDown />
                </a>
                <a className="btn" download href={p.resume}>
                  <Download /> Download Resume
                </a>
              </div>
              <div className="social">
                <a href={links.GitHub} aria-label="GitHub">
                  <FaGithub />
                </a>
                <a href={links.LinkedIn} aria-label="LinkedIn">
                  <FaLinkedinIn />
                </a>
                <a href={links.Email} aria-label="Email">
                  <Mail />
                </a>
                <em />
                <button
                  aria-label="Developer terminal"
                  title="Terminal (`)"
                  onClick={() => setTool("Terminal")}
                >
                  <Terminal />
                </button>
                <button
                  className="keys"
                  onClick={() => setTool("Commands")}
                  aria-label="Command palette"
                >
                  <Command /> K
                </button>
              </div>
            </div>
            <Stack />
            <div className="bottom">
              <a href="/recruiter">
                <BriefcaseBusiness /> Recruiter Mode
              </a>
              <a className="scroll" href="#about">
                <Mouse />
                Scroll to explore <ArrowDown />
              </a>
            </div>
          </div>
        </section>
        {sections.slice(1).map((title, i) => (
          <section
            className="chapter wrap"
            key={title}
            id={title.toLowerCase()}
          >
            <div className="label">
              0{i + 1} / {title}
            </div>
            {i === 0 && (
              <div className="split">
                <div>
                  <h2>
                    About me<span>.</span>
                  </h2>
                  <p>
                    I’m Monis, a Java developer based in New Delhi. I like
                    problems where the details matter. When a trade gets
                    cancelled, what happens to the foreign exchange deal tied to
                    it? How do you keep a record of both?
                  </p>
                  <p>
                    I work on those questions at TCS. Through ZorixLab, I also
                    build applications with clients, from the first workflow
                    sketch to deployment. I’m especially interested in how
                    distributed systems handle failures.
                  </p>
                  <a className="textlink" href={p.linkedin}>
                    Connect on LinkedIn <ArrowUpRight />
                  </a>
                </div>
                <Image
                  className="portrait"
                  src={p.portrait}
                  alt={p.name}
                  width={330}
                  height={390}
                />
              </div>
            )}
            {i === 1 && (
              <>
                <h2>
                  Experience<span>.</span>
                </h2>
                <div className="timeline">
                  {historyData.map(([date, name, role, body, note], j) => (
                    <details key={name} open={j === 0}>
                      <summary>
                        <small>{date}</small>
                        <div>
                          <h3>{name}</h3>
                          {role}
                        </div>
                      </summary>
                      <div>
                        <p>{body}</p>
                        <small>{note}</small>
                      </div>
                    </details>
                  ))}
                </div>
              </>
            )}
            {i === 2 && (
              <>
                <h2>
                  Selected work<span>.</span>
                </h2>
                <div className="tabs">
                  {["All", ...new Set(projects.map((q) => q.category))].map(
                    (s) => (
                      <button
                        key={s}
                        aria-pressed={s === filter}
                        onClick={() => setFilter(s)}
                      >
                        {s}
                      </button>
                    ),
                  )}
                </div>
                {projects
                  .filter((q) => filter === "All" || filter === q.category)
                  .map((q) => (
                    <motion.article
                      initial={reduced ? false : { opacity: 0.3 }}
                      animate={{ opacity: 1 }}
                      key={q.slug}
                      className="project split"
                    >
                      <a className="browser" href={"/projects/" + q.slug}>
                        <Image
                          width={1350}
                          height={844}
                          src={"/" + q.slug + ".webp"}
                          alt={q.name + " preview"}
                        />
                      </a>
                      <div>
                        <h3>{q.name}</h3>
                        <p>{q.summary}</p>
                        <small>{q.stack.join(" · ")}</small>
                        <div className="actions">
                          <a className="textlink" href={"/projects/" + q.slug}>
                            View case study <ArrowUpRight />
                          </a>
                          <a
                            href={p.github + "/" + q.repos[0]}
                            aria-label={q.name + " source"}
                          >
                            <FaGithub />
                          </a>
                          {q.live && <a href={q.live}>Live site ↗</a>}
                        </div>
                      </div>
                    </motion.article>
                  ))}
                <aside>
                  <h3>Inside ZorixLab</h3>
                  <p>{historyData[2][3]}</p>
                  <a className="textlink" href={p.studio}>
                    Visit ZorixLab <ArrowUpRight />
                  </a>
                </aside>
              </>
            )}
            {i === 3 && (
              <>
                <h2>
                  Technical skills<span>.</span>
                </h2>
                <Skills groups={skills} />
                <Dashboard />
              </>
            )}
            {i === 4 && (
              <>
                <h2>
                  Playground<span>.</span>
                </h2>
                <Playground terminal={() => setTool("Terminal")} />
              </>
            )}
            {i === 5 && <Contact />}
          </section>
        ))}
      </main>
      <footer className="wrap">
        <a href="#home">© {p.name} ↑</a>
        <button onClick={() => setSound(!sound)}>
          {sound ? <Volume2 /> : <VolumeX />} Sound {sound ? "on" : "off"}
        </button>
      </footer>
      <button className="ask" onClick={() => setTool("Ask Monis")}>
        <Sparkles /> Ask Monis
      </button>
      {tool && <Tools key={tool} tool={tool} setTool={setTool} theme={theme} />}
    </>
  );
}
function Contact() {
  const [time, setTime] = useState(""),
    [message, setMessage] = useState(""),
    [copied, setCopied] = useState(false);
  useEffect(() => {
    const tick = () =>
      setTime(
        new Date().toLocaleTimeString("en-IN", {
          timeZone: p.timezone,
          hour: "2-digit",
          minute: "2-digit",
        }),
      );
    tick();
    const id = setInterval(tick, 15000);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="split">
      <div>
        <h2>
          Let’s build something meaningful<span>.</span>
        </h2>
        <p>
          {p.status} · {p.location} {time}
        </p>
        <div className="flex items-center gap-4">
          <a href={links.Email}>{p.email}</a>
          <button
            aria-label="Copy email"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(p.email);
                setCopied(true);
              } catch {
                setMessage("Select the address to copy it manually.");
              }
            }}
          >
            {copied ? "Copied" : <Copy />}
          </button>
        </div>
        <div className="actions">
          {["GitHub", "LinkedIn", "Resume"].map((s) => (
            <a
              key={s}
              download={s === "Resume"}
              href={links[s as keyof typeof links]}
            >
              {s} ↗
            </a>
          ))}
        </div>
      </div>
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          const form = e.currentTarget,
            data = Object.fromEntries(new FormData(form));
          setMessage("Sending…");
          try {
            const r = await fetch("/api/contact", {
              method: "POST",
              body: JSON.stringify(data),
            });
            if (r.status === 429)
              return setMessage("Please try later or email directly.");
            if (r.status === 400)
              return setMessage("Check your email and message.");
            if (!r.ok) throw Error();
            setMessage("Message sent. Thank you!");
            form.reset();
          } catch {
            location.href =
              links.Email +
              "?subject=" +
              encodeURIComponent("Portfolio enquiry from " + data.name) +
              "&body=" +
              encodeURIComponent(data.message + "\n" + data.email);
            setMessage(
              "Send the draft in your email app, or email me directly.",
            );
          }
        }}
      >
        <label>
          Name
          <input required name="name" maxLength={80} />
        </label>
        <label>
          Email
          <input required type="email" name="email" maxLength={254} />
        </label>
        <input hidden tabIndex={-1} name="website" autoComplete="off" />
        <label>
          Message
          <textarea required name="message" maxLength={1500} rows={4} />
        </label>
        <button className="btn primary" disabled={message === "Sending…"}>
          Send Message <ArrowUpRight />
        </button>
        <p role="status">{message}</p>
      </form>
    </div>
  );
}
