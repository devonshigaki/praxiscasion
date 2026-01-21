import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Approach | Praxis Casion",
  description:
    "Our doctrine and operating principles. Discretion, readiness, coordination, and consequence.",
};

const principles = [
  {
    principle: "Discretion is a constraint, not a brand.",
    explanation:
      "We operate with discretion because the work demands it, not because it signals sophistication.",
  },
  {
    principle: "Readiness precedes reassurance.",
    explanation:
      "We prepare structures before they are needed. Confidence follows capability.",
  },
  {
    principle: "Coordination before communication.",
    explanation:
      "Action must be aligned before it is announced. Messaging follows execution.",
  },
  {
    principle: "Decisions are documented.",
    explanation:
      "Every material judgment is recorded. Accountability requires a record.",
  },
  {
    principle: "Outcomes must endure.",
    explanation:
      "We advise for durability. Solutions that collapse under scrutiny are failures.",
  },
  {
    principle: "Independence is maintained.",
    explanation:
      "We do not accept engagements that compromise our ability to counsel without conflict.",
  },
];

const engagementPhases = [
  {
    phase: "Entry",
    description:
      "All engagements begin with a confidential conversation to assess fit. We do not pursue business. Inquiries come through referral or direct outreach. Initial conversations are without obligation.",
  },
  {
    phase: "Cadence",
    description:
      "Engagement rhythm is determined by context. Some matters require daily coordination. Others require periodic counsel. We do not impose structure where it does not serve the work.",
  },
  {
    phase: "Deliverables",
    description:
      "We provide judgment, not reports. Where documentation is required, it is minimal, precise, and secure. We do not produce material for the sake of production.",
  },
  {
    phase: "Boundaries",
    description:
      "We define scope clearly. We do not expand beyond agreed parameters without explicit consent. We exit cleanly when the work is complete.",
  },
];

export default function ApproachPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-1 pt-20">
        {/* Header */}
        <section className="border-b border-border/50">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 py-24 lg:py-32">
            <div className="max-w-3xl">
              <h1 className="text-xs uppercase tracking-widest text-muted-foreground mb-6">
                Approach
              </h1>
              <p className="font-serif text-3xl md:text-4xl lg:text-5xl leading-tight text-balance">
                We act before clarity arrives.
              </p>
            </div>
          </div>
        </section>

        {/* Etymology Sections */}
        <section className="border-b border-border/50">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
              {/* Praxis */}
              <div className="space-y-6">
                <h2 className="font-serif text-2xl lg:text-3xl text-foreground">
                  Praxis
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  From the Greek <em>prassein</em>: to do, to act, to carry out.
                  In its earliest use, praxis referred to action taken in the
                  real world, especially action that carried consequence and
                  responsibility.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Aristotle used praxis to describe action in civic life,
                  leadership, and ethics. A leader demonstrated wisdom not by
                  explaining ideas, but by choosing well and acting under
                  imperfect conditions.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  In military, legal, and medical traditions, praxis came to
                  mean practice informed by experience. Judgment applied where
                  outcomes matter and records endure.
                </p>
              </div>

              {/* Casion */}
              <div className="space-y-6">
                <h2 className="font-serif text-2xl lg:text-3xl text-foreground">
                  Casion
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  From the Latin <em>occāsiō</em>: moment, opportunity,
                  favorable time. Sharing lineage with <em>cadere</em> — to
                  fall, to happen.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  In classical rhetoric and military theory, occasio referred to
                  the critical moment when conditions align for decisive action.
                  Miss the occasio, and the opportunity collapses. Recognize it,
                  and you shape what follows.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  In French military usage, occasion retained this temporal
                  precision: the moment requiring judgment, the instant when
                  hesitation costs more than error.
                </p>
              </div>
            </div>

            {/* Combined Meaning */}
            <div className="mt-16 pt-16 border-t border-border/50 max-w-3xl">
              <p className="font-serif text-xl lg:text-2xl text-foreground leading-relaxed text-balance">
                Together, Praxis Casion signals a firm operating at the
                intersection of informed action, critical timing, readiness,
                coordination, and consequence.
              </p>
            </div>
          </div>
        </section>

        {/* Operating Principles */}
        <section className="border-b border-border/50 bg-secondary/30">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-24">
            <div className="mb-12">
              <h2 className="text-xs uppercase tracking-widest text-muted-foreground mb-4">
                Operating Principles
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
              {principles.map((item) => (
                <div key={item.principle} className="space-y-3">
                  <h3 className="text-foreground font-medium">
                    {item.principle}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {item.explanation}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Engagement Model */}
        <section className="border-b border-border/50">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-24">
            <div className="mb-12">
              <h2 className="text-xs uppercase tracking-widest text-muted-foreground mb-4">
                Engagement Model
              </h2>
              <p className="font-serif text-2xl lg:text-3xl text-foreground leading-tight max-w-2xl text-balance">
                How we work with principals who require our counsel.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
              {engagementPhases.map((item, index) => (
                <div
                  key={item.phase}
                  className="space-y-4 pb-8 border-b border-border/50 md:border-b-0 last:border-b-0"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-serif text-3xl text-muted-foreground/30">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="text-lg text-foreground font-medium">
                      {item.phase}
                    </h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed pl-12">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Partnership Reference */}
        <section className="bg-secondary/30">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-24">
            <div className="max-w-3xl">
              <p className="text-muted-foreground leading-relaxed mb-4">
                Praxis Casion operates as a partner firm to{" "}
                <span className="text-foreground font-medium">
                  Sloane / Adler
                </span>
                .
              </p>
              <p className="text-muted-foreground leading-relaxed">
                This is not a rebrand, fork, or aesthetic experiment. It is the
                same architectural discipline, expressed in a different
                operational posture. Where Sloane / Adler communicates clarity,
                daylight, and visible judgment, Praxis Casion communicates
                judgment before visibility, coordination under uncertainty, and
                decisive action when timing matters more than explanation.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
