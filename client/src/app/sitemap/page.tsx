import { calculators, categories } from "@/data/calculators";
import BreadcrumbNav from "@/components/ui/BreadcrumbNav";

export default function SitemapPage() {
  const allPages = [
    { title: "Home", path: "/" },
    { title: "About", path: "/about" },
    { title: "Blog", path: "/blog" },
    { title: "Contact", path: "/contact" },
    { title: "Privacy Policy", path: "/privacy" },
    { title: "Terms of Service", path: "/terms" },
    { title: "Favorites", path: "/favorites" },
    ...categories.map(c => ({ title: c.title, path: `/categories/${c.slug}` })),
    ...calculators.map(c => ({ title: c.title, path: c.path })),
  ];

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <BreadcrumbNav items={[{ label: "Home", href: "/" }, { label: "Sitemap" }]} />
      <div className="mt-6">
        <h1 className="font-heading text-3xl font-bold mb-6">Sitemap</h1>
        <div className="grid sm:grid-cols-2 gap-2">
          {allPages.map((page, i) => (
            <a key={i} href={page.path} className="p-3 rounded-xl hover:bg-muted/50 text-sm text-muted-foreground hover:text-foreground transition-all">
              {page.title}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
