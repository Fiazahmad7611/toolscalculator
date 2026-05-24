import BreadcrumbNav from "@/components/ui/BreadcrumbNav";

export default function TermsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <BreadcrumbNav items={[{ label: "Home", href: "/" }, { label: "Terms of Service" }]} />
      <div className="mt-6">
        <h1 className="font-heading text-3xl md:text-4xl font-bold mb-6">Terms of Service</h1>
        <div className="space-y-4 text-muted-foreground leading-relaxed text-sm">
          <p>Last updated: January 2026</p>
          <h2 className="text-lg font-semibold text-foreground">1. Acceptance of Terms</h2>
          <p>By using TransCalc, you agree to these terms of service. If you do not agree, please do not use our services.</p>
          <h2 className="text-lg font-semibold text-foreground">2. Use of Service</h2>
          <p>TransCalc provides free online calculators for informational purposes. While we strive for accuracy, calculations should be verified independently for important decisions.</p>
          <h2 className="text-lg font-semibold text-foreground">3. Disclaimer</h2>
          <p>All calculators are provided &quot;as is&quot; without warranty. We are not liable for any damages arising from the use of our calculators. Always consult qualified professionals for financial, medical, or legal decisions.</p>
          <h2 className="text-lg font-semibold text-foreground">4. Changes</h2>
          <p>We reserve the right to modify these terms at any time. Continued use of the site constitutes acceptance of updated terms.</p>
        </div>
      </div>
    </div>
  );
}
