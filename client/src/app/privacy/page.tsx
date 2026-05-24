import BreadcrumbNav from "@/components/ui/BreadcrumbNav";

export default function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <BreadcrumbNav items={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]} />
      <div className="mt-6">
        <h1 className="font-heading text-3xl md:text-4xl font-bold mb-6">Privacy Policy</h1>
        <div className="space-y-4 text-muted-foreground leading-relaxed text-sm">
          <p>Last updated: January 2026</p>
          <h2 className="text-lg font-semibold text-foreground">1. Information We Collect</h2>
          <p>We do not collect or store any personal information. All calculations are performed locally in your browser. We use basic analytics to understand which calculators are popular so we can improve our services.</p>
          <h2 className="text-lg font-semibold text-foreground">2. Cookies</h2>
          <p>We use minimal cookies for theme preferences (dark/light mode) and basic analytics. No tracking cookies are used.</p>
          <h2 className="text-lg font-semibold text-foreground">3. Third-Party Services</h2>
          <p>We may display ads via Google AdSense. Google may use cookies for ad personalization. You can manage your ad preferences through your Google account.</p>
          <h2 className="text-lg font-semibold text-foreground">4. Contact</h2>
          <p>If you have questions about this privacy policy, please contact us through our Contact page.</p>
        </div>
      </div>
    </div>
  );
}
