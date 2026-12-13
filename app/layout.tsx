import localFont from "next/font/local";
const GeistSans = localFont({
  src: "../node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-geist-sans",
  display: "swap",
});
import { profile as p } from "./data";
import "./style.css";
import { base } from "./base";
export const metadata = {
  metadataBase: base,
  title: p.name + " — " + p.role,
  description: p.summary,
  openGraph: { images: ["/stack.png"] },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={GeistSans.variable} suppressHydrationWarning>
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{document.documentElement.dataset.theme=localStorage.theme||'dark'}catch{}",
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: p.name,
              jobTitle: p.role,
              worksFor: { "@type": "Organization", name: p.company },
              sameAs: [p.github, p.linkedin],
            }),
          }}
        />
        {children}
      </body>
    </html>
  );
}
