import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Approach | Praxis Casion Defense Technologies",
  description:
    "Our doctrine and operating principles. We operationalize innovation before barriers form.",
};

const principles = [
  {
    title: "Bias for Action",
    description: "Progress is created by decisive movement, not prolonged deliberation.",
  },
  {
    title: "Speed with Discipline",
    description: "Efficiency matters, but speed must be intentional, structured, and repeatable.",
  },
  {
    title: "Professional Conduct as a Baseline",
    description: "Mission success depends on disciplined, respectful, and ethical engagement.",
  },
  {
    title: "Radical Collaboration",
    description: "Cross-functional collaboration and open information flow are essential to breaking silos and accelerating outcomes.",
  },
  {
    title: "Shared Understanding, Shared Ownership",
    description: "Clear communication and transparency align teams and drive collective accountability.",
  },
  {
    title: "Pursuit of the Unreasonable",
    description: "Meaningful innovation comes from those willing to attempt what others consider impossible.",
  },
];

const engagementPhases = [
  {
    phase: "Discovery",
    description:
      "All engagements begin with a structured discovery process to assess mission requirements, stakeholder alignment, and technical readiness. We scope requirements before committing resources.",
  },
  {
    phase: "Integration",
    description:
      "We embed with your teams to understand operational context. Our approach prioritizes knowledge transfer and sustainable capability building over consultant dependency.",
  },
  {
    phase: "Execution",
    description:
      "Delivery against agreed milestones with continuous feedback loops. We measure success by mission outcomes, not activity metrics.",
  },
  {
    phase: "Transition",
    description:
      "Clean handoffs with documented processes and trained personnel. We build organizational capability, not permanent support requirements.",
  },
];

export default function ApproachPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-1 pt-24">
        {/* Header */}
        <section className="border-b border-border/50">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 py-24 lg:py-32">
            <div className="max-w-3xl">
              <h1 className="text-xs uppercase tracking-widest text-muted-foreground mb-6">
                Approach
              </h1>
              <p className="font-serif text-3xl md:text-4xl lg:text-5xl leading-tight text-balance">
                We operationalize innovation before barriers form.
              </p>
            </div>
          </div>
        </section>

        {/* Operating Principles */}
        <section className="border-b border-border/50 bg-secondary/20">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-24">
            <div className="mb-12">
              <h2 className="text-xs uppercase tracking-widest text-muted-foreground mb-4">
                Operating Principles
              </h2>
              <p className="font-serif text-2xl lg:text-3xl text-foreground leading-tight max-w-2xl text-balance">
                The values that drive mission success.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
              {principles.map((item) => (
                <div key={item.title} className="space-y-3 p-6 border border-border/50 bg-background">
                  <h3 className="text-foreground font-medium">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {item.description}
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
                How We Work With Principals Who Require Mission Success
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
              {engagementPhases.map((item, index) => (
                <div
                  key={item.phase}
                  className="space-y-4 p-6 border border-border/50"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-3xl text-accent/50">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="text-lg text-foreground font-medium">
                      {item.phase}
                    </h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Praxis */}
        <section className="bg-secondary/20">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-24">
            <div className="max-w-3xl">
              <h2 className="text-xs uppercase tracking-widest text-muted-foreground mb-6">
                Why Praxis Casion
              </h2>
              <p className="font-serif text-xl lg:text-2xl text-foreground leading-relaxed mb-6 text-balance">
                We serve as the essential bridge between government program offices, innovative technology developers, and the end users they support.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Praxis bridges government, innovators, and operators to de-risk technology and deliver on mission, schedule, and cost. You are not buying a capability. You are securing mission success.
              </p>
              <a
                href="/contact"
                className="inline-flex items-center gap-2 text-sm text-foreground hover:text-accent transition-colors"
              >
                Start a conversation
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
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
