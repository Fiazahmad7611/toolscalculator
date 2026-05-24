import BreadcrumbNav from "@/components/ui/BreadcrumbNav";

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <BreadcrumbNav items={[{ label: "Home", href: "/" }, { label: "About" }]} />
      <div className="mt-6">
        <h1 className="font-heading text-3xl md:text-4xl font-bold mb-6">About TransCalc</h1>
        <div className="space-y-4 text-muted-foreground leading-relaxed">
          <p>TransCalc is a free, modern calculator platform designed to help you perform everyday calculations quickly and accurately. Whether you need to calculate your BMI, estimate a mortgage payment, convert currencies, or determine the cost of AI API calls, TransCalc has you covered.</p>
          <p>Our mission is to make calculation tools accessible to everyone, with a beautiful and intuitive interface that works on any device.</p>
          <h2 className="text-xl font-semibold text-foreground mt-8">Why TransCalc?</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>Free & Open</strong> &mdash; All calculators are completely free to use</li>
            <li><strong>Privacy First</strong> &mdash; Calculations happen in your browser; we don&apos;t store your data</li>
            <li><strong>Modern Design</strong> &mdash; Beautiful, responsive UI that&apos;s a pleasure to use</li>
            <li><strong>Comprehensive</strong> &mdash; From health to finance to AI, we cover all your calculation needs</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
