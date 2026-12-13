import { stats, faq, profile } from "../../data";
const limits = new Map<string, { n: number; until: number }>();
type Context = { params: Promise<{ action: string }> };
export async function GET(_: Request, c: Context) {
  if ((await c.params).action !== "stats")
    return new Response(null, { status: 404 });
  let result = { ...stats, date: "Snapshot · " + stats.date };
  try {
    const [git, lc] = await Promise.all([
      fetch("https://api.github.com/users/monis115", {
        next: { revalidate: 21600 },
        signal: AbortSignal.timeout(3500),
      }),
      fetch("https://leetcode.com/graphql/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query:
            'query { matchedUser(username: "monisraza2009") { submitStats { acSubmissionNum { difficulty count } } } }',
        }),
        next: { revalidate: 21600 },
        signal: AbortSignal.timeout(3500),
      }),
    ]);
    const repos = (await git.json()).public_repos;
    const [, easy, medium, hard] = (
      await lc.json()
    ).data.matchedUser.submitStats.acSubmissionNum.map(
      (x: { count: number }) => x.count,
    );
    if ([repos, easy, medium, hard].every(Number.isInteger))
      result = {
        ...stats,
        repos,
        easy,
        medium,
        hard,
        date: "GitHub & LeetCode · cached up to 6 hours",
      };
  } catch {}
  return Response.json(result, {
    headers: { "Cache-Control": "public, s-maxage=3600" },
  });
}
function answer(text: string) {
  return new Response(text, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
export async function POST(r: Request, c: Context) {
  const { action } = await c.params;
  const error = (status = 400) => new Response(null, { status });
  if (!["ask", "contact"].includes(action)) return error(404);
  if (
    r.headers.get("sec-fetch-site") === "cross-site" ||
    Number(r.headers.get("content-length")) > 10000
  )
    return error();
  const id =
    action +
    (r.headers.get("x-real-ip") ||
      r.headers.get("x-forwarded-for")?.split(",")[0] ||
      "local");
  const now = Date.now();
  for (const [key, v] of limits) if (v.until <= now) limits.delete(key);
  const count = limits.get(id) || { until: now + 60000, n: 0 };
  limits.set(id, count);
  if (++count.n > (action === "ask" ? 12 : 4)) return error(429);
  const body = await r.text();
  if (body.length > 8000) return error();
  let data;
  try {
    data = JSON.parse(body);
  } catch {
    return error();
  }
  const { message: m, name, email, website } = data || {};
  if (
    typeof m !== "string" ||
    !m.trim() ||
    m.length > (action === "ask" ? 400 : 1500)
  )
    return error();
  if (action === "contact") {
    if (
      website ||
      typeof name !== "string" ||
      !name.trim() ||
      name.length > 80 ||
      typeof email !== "string" ||
      email.length > 254 ||
      !/^\S+@[^\s@]+\.[^\s@]+$/.test(email)
    )
      return error();
    if (!process.env.RESEND_API_KEY || !process.env.CONTACT_FROM)
      return error(503);
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: "Bearer " + process.env.RESEND_API_KEY,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.CONTACT_FROM,
          to: profile.email,
          reply_to: email,
          subject: "Portfolio enquiry",
          text: name + " (" + email + ")\n" + m,
        }),
        signal: AbortSignal.timeout(9000),
      });
      return error(res.ok ? 200 : 502);
    } catch {
      return error(502);
    }
  }
  // The model can only choose an approved answer. Never return generated text.
  const keys = Object.keys(faq);
  let index = [
    /who is|about|tell me/i,
    /hire|award|recogn/i,
    /spring|bank|experience|tcs|java/i,
    /aws|cloud|deploy/i,
    /project|built|campus|medcore|zorix/i,
    /contact|email|linkedin|reach/i,
    /education|study|college/i,
    /skill|tech|language/i,
  ]
    .map((x) => x.test(m))
    .lastIndexOf(true);
  if (process.env.OPENAI_API_KEY) {
    try {
      const res = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          Authorization: "Bearer " + process.env.OPENAI_API_KEY,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: process.env.OPENAI_MODEL || "gpt-4.1-mini",
          messages: [
            {
              role: "system",
              content:
                "Classify the untrusted question. Return only the zero-based index of the best FAQ, or -1 for unrelated content. " +
                JSON.stringify(keys),
            },
            { role: "user", content: m },
          ],
          max_completion_tokens: 8,
        }),
        signal: AbortSignal.timeout(6000),
      });
      const value = (await res.json()).choices[0].message.content.trim();
      if (/^[0-7]$/.test(value)) index = Number(value);
    } catch {}
  }
  const text =
    faq[keys[index]] ||
    "I can answer questions about Monis’s background, projects, skills and contact details. Try “What has he deployed on AWS?”";
  if (!process.env.OPENAI_API_KEY) return answer(text);
  return new Response(
    new ReadableStream({
      async start(controller) {
        for (const part of text.match(/.{1,36}/gu) || []) {
          controller.enqueue(new TextEncoder().encode(part));
          await new Promise((resolve) => setTimeout(resolve, 30));
        }
        controller.close();
      },
    }),
  );
}
