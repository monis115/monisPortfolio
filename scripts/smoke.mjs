import assert from "node:assert/strict";
import test from "node:test";
const base = process.env.TEST_URL || "http://127.0.0.1:3100";
for (const path of [
  "/",
  "/projects/campus",
  "/projects/medcore",
  "/projects/zorix",
  "/recruiter",
  "/Monis-Raza.pdf",
  "/sitemap.xml",
  "/robots.txt",
  "/walkthrough.mp4",
  "/missing-page",
]) {
  test(path, async () => {
    const r = await fetch(base + path);
    assert.equal(r.status, path === "/missing-page" ? 404 : 200);
    assert.ok((await r.arrayBuffer()).byteLength);
  });
}
for (const [path, data] of [
  ["ask", {}],
  ["ask", { message: "x".repeat(401) }],
  ["contact", { name: "Test", email: "invalid", message: "Preview" }],
  ["contact", { website: "spam", message: "Spam" }],
]) {
  test("Reject invalid " + path + " data", async () =>
    assert.equal(
      (
        await fetch(base + "/api/" + path, {
          method: "POST",
          body: JSON.stringify(data),
        })
      ).status,
      400,
    ),
  );
}
test("Activity counts", async () => {
  const r = await fetch(base + "/api/stats");
  const data = await r.json();
  for (const key of ["repos", "easy", "medium", "hard"])
    assert.ok(Number.isInteger(data[key]));
});
