import { projects } from "./data";
import { base } from "./base";
export default function sitemap() {
  return ["/", "/recruiter", ...projects.map((p) => "/projects/" + p.slug)].map(
    (path) => ({ url: new URL(path, base).href }),
  );
}
