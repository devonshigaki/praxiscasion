import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Principals | Praxis Caisson Defense Technologies",
  description:
    "Leadership with experience in defense, technology, government, and healthcare systems.",
};

const principals = [
  {
    name: "M. Aldridge",
    domain: "Defense & Strategic Operations",
    background:
      "Former senior defense advisor with experience across DoD program offices and allied defense ministries. Two decades in operational planning, technical program management, and mission integration.",
    emphasis: "Enterprise readiness, command alignment, operational coordination.",
  },
  {
    name: "C. Harwell",
    domain: "Technology & Government Integration",
    background:
      "Former venture executive with extensive experience bridging commercial technology and federal procurement. Deep expertise in non-traditional acquisition pathways and compliance frameworks.",
    emphasis: "Venture integration, procurement navigation, technology operationalization.",
  },
  {
    name: "R. Castillo",
    domain: "Healthcare & Mission Systems",
    background:
      "Former federal health technology leader with experience designing and implementing care delivery systems at scale. Expert in AI integration, case management platforms, and clinical workflow optimization.",
    emphasis: "Healthcare enablement, digital transformation, patient-centered technology.",
  },
];

const standards = [
  {
    title: "Mission Focus",
    description:
      "Every engagement is evaluated against mission impact. We measure success by outcomes delivered to end users, not billable hours or activity metrics.",
  },
  {
    title: "Security & Compliance",
    description:
      "We maintain rigorous security standards and compliance with all applicable federal requirements. Information security is foundational, not an afterthought.",
  },
  {
    title: "Transparency",
    description:
      "Clear communication on scope, timelines, and resource requirements. We proactively surface risks and recommend course corrections before problems compound.",
  },
];

export default function PrincipalsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-1 pt-24">
        {/* Header */}
        <section className="border-b border-border/50">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 py-24 lg:py-32">
            <div className="max-w-3xl">
              <h1 className="text-xs uppercase tracking-widest text-muted-foreground mb-6">
                Principals
              </h1>
              <p className="font-serif text-3xl md:text-4xl lg:text-5xl leading-tight text-balance">
                Judgment shaped by mission experience.
              </p>
              <p className="mt-8 text-muted-foreground leading-relaxed max-w-2xl">
                Our principals bring decades of experience across defense, government technology, and healthcare systems. They lead from experience, not theory.
              </p>
            </div>
          </div>
        </section>

        {/* Principals */}
        <section className="border-b border-border/50">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-24">
            <div className="space-y-16 lg:space-y-24">
              {principals.map((principal, index) => (
                <div
                  key={principal.name}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pb-16 lg:pb-24 border-b border-border/50 last:border-b-0 last:pb-0"
                >
                  {/* Name and Domain */}
                  <div className="lg:col-span-4">
                    <span className="font-mono text-4xl lg:text-5xl text-accent/50 block mb-4">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h2 className="font-serif text-2xl lg:text-3xl text-foreground mb-2">
                      {principal.name}
                    </h2>
                    <p className="text-sm text-accent tracking-wide">
                      {principal.domain}
                    </p>
                  </div>

                  {/* Background */}
                  <div className="lg:col-span-8 space-y-6">
                    <p className="text-muted-foreground leading-relaxed">
                      {principal.background}
                    </p>
                    <div className="pt-4 border-t border-border/50">
                      <p className="text-sm text-muted-foreground">
                        <span className="text-foreground font-medium">
                          Emphasis:
                        </span>{" "}
                        {principal.emphasis}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Standards */}
        <section className="bg-secondary/30">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-24">
            <div className="mb-12">
              <h2 className="text-xs uppercase tracking-widest text-muted-foreground mb-4">
                Standards
              </h2>
              <p className="font-serif text-2xl lg:text-3xl text-foreground leading-tight max-w-2xl text-balance">
                The commitments that govern every engagement.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
              {standards.map((standard) => (
                <div key={standard.title} className="space-y-4 p-6 border border-border/50 bg-background">
                  <h3 className="text-foreground font-medium text-lg">
                    {standard.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {standard.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
