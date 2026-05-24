import { calculators, categories } from "@/data/calculators";

const BASE = "https://transcalc.vercel.app";

export async function GET() {
  const staticPages = ["/", "/about", "/blog", "/contact", "/privacy", "/terms", "/favorites"];
  const categoryPages = categories.map(c => `/categories/${c.slug}`);
  const calculatorPages = calculators.map(c => c.path);
  const allPages = [...staticPages, ...categoryPages, ...calculatorPages];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${allPages.map(page => `<url><loc>${BASE}${page}</loc><priority>${page === "/" ? "1.0" : "0.8"}</priority></url>`).join("\n  ")}
</urlset>`;

  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}
