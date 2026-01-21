import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Practice | Praxis Casion",
  description:
    "Capabilities in operational readiness, strategic coordination, decision support, and governance alignment.",
};

const capabilities = [
  {
    title: "Operational Readiness",
    definition:
      "Structures and protocols established before they are required.",
    bullets: [
      "Contingency architecture and scenario planning",
      "Command alignment across distributed teams",
      "Rapid mobilization frameworks",
    ],
    application:
      "For principals who cannot afford to build capacity during crisis.",
  },
  {
    title: "Strategic Coordination",
    definition:
      "Alignment of interests and actions across jurisdictions and stakeholders.",
    bullets: [
      "Multi-party negotiation and sequencing",
      "Cross-border operational synchronization",
      "Stakeholder mapping and influence analysis",
    ],
    application:
      "For matters where coordination failure carries irreversible consequence.",
  },
  {
    title: "Decision Support",
    definition:
      "Judgment frameworks for action under incomplete information.",
    bullets: [
      "Intelligence synthesis and assessment",
      "Option development and consequence modeling",
      "Real-time decision architecture",
    ],
    application:
      "For situations where waiting for certainty is not an option.",
  },
  {
    title: "Crisis Posture",
    definition: "Response and continuity when normal operations fail.",
    bullets: [
      "Crisis communication and sequencing",
      "Reputational exposure assessment",
      "Operational continuity under pressure",
    ],
    application:
      "For principals facing acute disruption with lasting reputational stakes.",
  },
  {
    title: "Governance Alignment",
    definition:
      "Command structures that reflect actual authority and accountability.",
    bullets: [
      "Board and leadership advisory",
      "Succession and transition planning",
      "Fiduciary responsibility architecture",
    ],
    application:
      "For organizations where governance gaps create operational risk.",
  },
];

export default function PracticePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-1 pt-20">
        {/* Header */}
        <section className="border-b border-border/50">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 py-24 lg:py-32">
            <div className="max-w-3xl">
              <h1 className="text-xs uppercase tracking-widest text-muted-foreground mb-6">
                Practice
              </h1>
              <p className="font-serif text-3xl md:text-4xl lg:text-5xl leading-tight text-balance">
                Capabilities, not services. Judgment, not process.
              </p>
              <p className="mt-8 text-muted-foreground leading-relaxed max-w-2xl">
                We advise on matters where timing, discretion, and coordinated
                action determine outcome. Each engagement is structured to the
                specific context. We do not offer standardized deliverables.
              </p>
            </div>
          </div>
        </section>

        {/* Capabilities */}
        <section>
          <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-24">
            <div className="space-y-16 lg:space-y-24">
              {capabilities.map((capability, index) => (
                <div
                  key={capability.title}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pb-16 lg:pb-24 border-b border-border/50 last:border-b-0 last:pb-0"
                >
                  {/* Number and Title */}
                  <div className="lg:col-span-4">
                    <span className="font-serif text-4xl lg:text-5xl text-muted-foreground/30 block mb-4">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h2 className="font-serif text-2xl lg:text-3xl text-foreground">
                      {capability.title}
                    </h2>
                  </div>

                  {/* Content */}
                  <div className="lg:col-span-8 space-y-6">
                    <p className="text-foreground leading-relaxed text-lg">
                      {capability.definition}
                    </p>

                    <ul className="space-y-3">
                      {capability.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-3 text-muted-foreground"
                        >
                          <span className="w-1 h-1 bg-accent rounded-full mt-2.5 shrink-0" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <p className="text-sm text-muted-foreground pt-4 border-t border-border/50">
                      {capability.application}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="border-t border-border/50 bg-secondary/30">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-24">
            <div className="max-w-2xl">
              <p className="font-serif text-xl md:text-2xl leading-relaxed mb-8 text-balance">
                If these capabilities align with your requirements, we welcome a
                confidential conversation.
              </p>
              <a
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
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
