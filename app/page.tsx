import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import Link from "next/link";

const pillars = [
  {
    title: "Coordination",
    description: "Alignment across jurisdictions and stakeholders when synchronization determines outcome.",
  },
  {
    title: "Readiness",
    description: "Preparation that anticipates the moment. Structures built before they are needed.",
  },
  {
    title: "Execution",
    description: "Action informed by experience. Judgment applied where decisions must endure.",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="min-h-screen flex flex-col justify-center pt-20">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 py-24 lg:py-32">
            <div className="max-w-4xl">
              {/* Hero Headline */}
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-tight tracking-tight text-balance">
                Action when timing matters more than explanation.
              </h1>

              {/* Subhead */}
              <p className="mt-8 text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl">
                Strategic coordination and judgment under uncertainty. We advise
                principals who must act before clarity arrives.
              </p>

              {/* CTA */}
              <div className="mt-12">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-foreground text-background text-sm tracking-wide hover:bg-foreground/90 transition-colors duration-200"
                >
                  Request a conversation
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Practice Pillars */}
        <section className="border-t border-border/50">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 py-24 lg:py-32">
            <div className="mb-16">
              <h2 className="text-xs uppercase tracking-widest text-muted-foreground mb-4">
                Practice
              </h2>
              <p className="font-serif text-2xl md:text-3xl lg:text-4xl leading-tight max-w-2xl text-balance">
                We operate at the intersection of informed action and critical timing.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
              {pillars.map((pillar, index) => (
                <div
                  key={pillar.title}
                  className="group relative"
                >
                  <div className="mb-6">
                    <span className="font-serif text-5xl lg:text-6xl text-muted-foreground/30">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="text-lg font-medium mb-3 text-foreground">
                    {pillar.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-16 pt-16 border-t border-border/50">
              <Link
                href="/practice"
                className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                View full practice areas
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </Link>
            </div>
          </div>
        </section>

        {/* Engagement Posture */}
        <section className="border-t border-border/50 bg-secondary/30">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 py-24 lg:py-32">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
              <div>
                <h2 className="text-xs uppercase tracking-widest text-muted-foreground mb-4">
                  Engagement
                </h2>
                <p className="font-serif text-2xl md:text-3xl leading-tight text-balance">
                  Limited engagements. Confidential counsel. Selective practice.
                </p>
              </div>

              <div className="space-y-6">
                <p className="text-muted-foreground leading-relaxed">
                  We do not pursue volume. We do not publish case studies. We
                  advise a limited number of principals on matters where
                  judgment, timing, and discretion determine outcome.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Praxis Casion operates as a partner firm to{" "}
                  <span className="text-foreground font-medium">Sloane / Adler</span>,
                  sharing a commitment to architectural discipline expressed
                  through different operational postures.
                </p>
                <div className="pt-4">
                  <Link
                    href="/approach"
                    className="inline-flex items-center gap-2 text-sm text-foreground hover:text-muted-foreground transition-colors"
                  >
                    Our approach
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M17 8l4 4m0 0l-4 4m4-4H3"
                      />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Credential Signal */}
        <section className="border-t border-border/50">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 py-24 lg:py-32">
            <div className="max-w-3xl">
              <p className="text-muted-foreground leading-relaxed mb-8">
                Our principals have held positions of responsibility in
                government, defense, finance, and international organizations.
                We do not disclose client relationships. Our credibility is
                established through referral and record.
              </p>
              <Link
                href="/principals"
                className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Meet the principals
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
