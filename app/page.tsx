import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { WorldClocks } from "@/components/world-clocks";
import Link from "next/link";

const capabilities = [
  {
    num: "01",
    title: "Enterprise Readiness",
    description: "Functions designed, aligned, and validated ahead of operational demand.",
  },
  {
    num: "02",
    title: "Strategic Communication",
    description: "Messaging frameworks established before alignment is required.",
  },
  {
    num: "03",
    title: "Venture Integration",
    description: "Commercial innovation translated into deployable government solutions.",
  },
  {
    num: "04",
    title: "Healthcare Delivery",
    description: "Technology that prioritizes care delivery over administrative burden.",
  },
];

const principles = [
  { title: "Bias for Action", description: "Progress is created by decisive movement, not prolonged deliberation." },
  { title: "Speed with Discipline", description: "Efficiency matters, but speed must be intentional, structured, and repeatable." },
  { title: "Professional Conduct as a Baseline", description: "Mission success depends on disciplined, respectful, and ethical engagement." },
  { title: "Radical Collaboration", description: "Cross-functional collaboration and open information flow are essential to breaking silos and accelerating outcomes." },
  { title: "Shared Understanding, Shared Ownership", description: "Clear communication and transparency align teams and drive collective accountability." },
  { title: "Pursuit of the Unreasonable", description: "Meaningful innovation comes from those willing to attempt what others consider impossible." },
];

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="min-h-screen flex flex-col justify-center pt-24">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-24">
            <div className="max-w-4xl mx-auto text-center">
              {/* Hero Headline */}
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-tight tracking-tight text-balance">
                Command the Future. Own the Advantage. Together, We Master the Mission.
              </h1>

              {/* Primary Statement */}
              <p className="mt-10 text-lg md:text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
                Praxis bridges government, innovators, and operators to de-risk technology and deliver on mission, schedule, and cost. You are not buying a capability. You are securing mission success.
              </p>

              {/* CTA */}
              <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-foreground text-background text-sm tracking-wide hover:bg-foreground/90 transition-colors duration-200"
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
                </Link>
                <Link
                  href="/capabilities"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-border text-foreground text-sm tracking-wide hover:bg-secondary transition-colors duration-200"
                >
                  View Capabilities
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Capabilities Preview */}
        <section className="border-t border-border/50 bg-secondary/20">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 py-24 lg:py-32">
            <div className="mb-16">
              <h2 className="text-xs uppercase tracking-widest text-muted-foreground mb-4">
                Capabilities
              </h2>
              <p className="font-serif text-2xl md:text-3xl lg:text-4xl leading-tight max-w-2xl text-balance">
                We operationalize innovation before barriers form.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {capabilities.map((cap) => (
                <div
                  key={cap.title}
                  className="group relative p-6 border border-border/50 bg-background hover:border-accent/50 transition-colors"
                >
                  <span className="font-mono text-3xl text-accent/40 block mb-4">
                    {cap.num}
                  </span>
                  <h3 className="text-lg font-medium mb-3 text-foreground">
                    {cap.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {cap.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-12 text-center">
              <Link
                href="/capabilities"
                className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                View all capabilities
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

        {/* Operating Principles Preview */}
        <section className="border-t border-border/50">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 py-24 lg:py-32">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
              <div>
                <h2 className="text-xs uppercase tracking-widest text-muted-foreground mb-4">
                  Operating Principles
                </h2>
                <p className="font-serif text-2xl md:text-3xl leading-tight text-balance">
                  How we deliver mission success.
                </p>
              </div>

              <div className="space-y-8">
                {principles.map((principle) => (
                  <div key={principle.title} className="space-y-2">
                    <h3 className="text-foreground font-medium">{principle.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {principle.description}
                    </p>
                  </div>
                ))}
                <div className="pt-4">
                  <Link
                    href="/approach"
                    className="inline-flex items-center gap-2 text-sm text-foreground hover:text-accent transition-colors"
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

        {/* CTA Section */}
        <section className="border-t border-border/50 bg-secondary/20">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 py-24 lg:py-32">
            <div className="max-w-3xl mx-auto text-center">
              {/* Subtext Above Clocks */}
              <p className="text-sm text-muted-foreground uppercase tracking-widest mb-12">
                We serve as the essential bridge between government program offices, innovative technology developers, and the end users they support.
              </p>

              {/* World Clocks - Situation Room */}
              <div className="mb-12">
                <WorldClocks />
              </div>

              <p className="font-serif text-2xl md:text-3xl lg:text-4xl leading-tight mb-8 text-balance">
                Ready to secure mission success?
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 bg-foreground text-background text-sm tracking-wide hover:bg-foreground/90 transition-colors duration-200"
              >
                Start a Conversation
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
