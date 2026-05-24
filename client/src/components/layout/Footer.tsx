import Link from "next/link";

const footerLinks = {
  Calculators: [
    { href: "/calculators/bmi", label: "BMI Calculator" },
    { href: "/calculators/loan", label: "Loan Calculator" },
    { href: "/calculators/mortgage", label: "Mortgage Calculator" },
    { href: "/calculators/scientific", label: "Scientific Calculator" },
    { href: "/calculators/percentage", label: "Percentage Calculator" },
    { href: "/calculators/currency", label: "Currency Converter" },
    { href: "/calculators/crypto-profit", label: "Crypto Profit Calculator" },
    { href: "/calculators/age", label: "Age Calculator" },
  ],
  Categories: [
    { href: "/categories/finance", label: "Finance" },
    { href: "/categories/health", label: "Health" },
    { href: "/categories/math", label: "Math" },
    { href: "/categories/date-time", label: "Date & Time" },
    { href: "/categories/crypto", label: "Crypto" },
    { href: "/categories/ai", label: "AI Tools" },
    { href: "/categories/education", label: "Education" },
  ],
  Company: [
    { href: "/about", label: "About" },
    { href: "/blog", label: "Blog" },
    { href: "/contact", label: "Contact" },
    { href: "/privacy", label: "Privacy Policy" },
    { href: "/terms", label: "Terms of Service" },
  ],
};

export default function Footer() {
  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center">
                <span className="text-white font-bold text-sm">T</span>
              </div>
              <span className="font-heading text-lg font-bold gradient-text">TransCalc</span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-sm">
              Your all-in-one calculator platform. Free, fast, and professional calculation tools for everyone. From finance to health, we&apos;ve got you covered.
            </p>
          </div>
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="font-heading font-semibold text-sm mb-4 uppercase tracking-wider text-muted-foreground">{title}</h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} TransCalc. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground">
            Built with precision for accuracy. Always verify important calculations.
          </p>
        </div>
      </div>
    </footer>
  );
}
