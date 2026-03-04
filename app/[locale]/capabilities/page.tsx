import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Capabilities | Praxis Casion Defense Technologies",
  description:
    "Enterprise Readiness, Strategic Communication, Venture Integration, and Healthcare Delivery Enablement.",
};

const capabilities = [
  {
    num: "01",
    title: "Enterprise Readiness",
    descriptor: "Functions designed, aligned, and validated ahead of operational demand.",
    body: "Praxis builds the foundational systems that allow organizations to anticipate complexity and act with speed and confidence. By integrating decision data, execution workflows, and secure governance under disciplined technical program management, we enable scenario planning, synchronized command across distributed teams, and rapid activation, ensuring readiness exists before it is needed.",
  },
  {
    num: "02",
    title: "Strategic Communication",
    descriptor: "Messaging frameworks established before alignment is required.",
    body: "Praxis builds communication structures that connect operational reality to strategic intent. By shaping clear narratives, aligning stakeholder understanding, and enabling two-way information flow, we support scenario-based planning, leadership alignment across organizations, and timely engagement, ensuring communication drives coordinated action rather than reaction.",
  },
  {
    num: "03",
    title: "Venture Integration",
    descriptor: "Commercial innovation translated into deployable government solutions.",
    body: "Praxis partners with venture-backed technology companies to operationalize their core platforms for adoption across the federal enterprise. By adapting commercial capabilities to government procurement, security, and compliance requirements, we reduce barriers to entry, accelerate adoption through non-traditional pathways, and align emerging technologies to solve the government's most complex mission challenges.",
  },
  {
    num: "04",
    title: "Healthcare Delivery Enablement",
    descriptor: "Technology that prioritizes care delivery over administrative burden.",
    body: "Praxis designs and integrates digital solutions that directly support veterans and the professionals who serve them. By equipping social workers, clinicians, and care teams with intelligent case management platforms, robotics, and inclusive AI, we reduce administrative friction, apply predictive insights, minimize error, and return time to patient care, improving outcomes while increasing trust and confidence across the care ecosystem.",
  },
];

export default function CapabilitiesPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-1 pt-24">
        {/* Header */}
        <section className="border-b border-border/50">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 py-24 lg:py-32">
            <div className="max-w-3xl">
              <h1 className="text-xs uppercase tracking-widest text-muted-foreground mb-6">
                Capabilities
              </h1>
              <p className="font-serif text-3xl md:text-4xl lg:text-5xl leading-tight text-balance">
                We operationalize innovation before barriers form.
              </p>
              <p className="mt-8 text-muted-foreground leading-relaxed max-w-2xl">
                Praxis bridges government, innovators, and operators to de-risk technology and deliver on mission, schedule, and cost. Each capability area represents a core competency in mission delivery.
              </p>
            </div>
          </div>
        </section>

        {/* Capabilities - Tab-style display */}
        <section>
          <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-24">
            <div className="space-y-16 lg:space-y-24">
              {capabilities.map((capability) => (
                <div
                  key={capability.title}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pb-16 lg:pb-24 border-b border-border/50 last:border-b-0 last:pb-0"
                >
                  {/* Number and Title */}
                  <div className="lg:col-span-4">
                    <span className="font-mono text-4xl lg:text-5xl text-accent/50 block mb-4">
                      {capability.num}
                    </span>
                    <h2 className="font-serif text-2xl lg:text-3xl text-foreground">
                      {capability.title}
                    </h2>
                  </div>

                  {/* Content */}
                  <div className="lg:col-span-8 space-y-6">
                    <p className="text-foreground leading-relaxed text-lg font-medium">
                      {capability.descriptor}
                    </p>
                    <p className="text-muted-foreground leading-relaxed">
                      {capability.body}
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
                Ready to operationalize your mission requirements?
              </p>
              <a
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 bg-foreground text-background text-sm tracking-wide hover:bg-foreground/90 transition-colors duration-200"
              >
                Request Partnership Inquiry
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
