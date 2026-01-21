import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Principals | Praxis Casion",
  description:
    "Leadership with experience in government, defense, finance, and international organizations.",
};

const principals = [
  {
    name: "M. Aldridge",
    domain: "Defense & Strategic Planning",
    background:
      "Former senior policy advisor with experience across allied defense ministries. Two decades in operational planning and crisis coordination.",
    emphasis: "Command alignment, contingency architecture, cross-border coordination.",
  },
  {
    name: "C. Harwell",
    domain: "Finance & Governance",
    background:
      "Former managing director at a major international financial institution. Board advisory across regulated industries.",
    emphasis: "Fiduciary structure, governance alignment, succession planning.",
  },
  {
    name: "R. Castillo",
    domain: "International Affairs",
    background:
      "Former diplomat with postings across three continents. Experience in multilateral negotiations and crisis diplomacy.",
    emphasis: "Stakeholder coordination, reputational exposure, cross-jurisdictional matters.",
  },
];

const standards = [
  {
    title: "Confidentiality",
    description:
      "We do not disclose client relationships, past or present. All engagement details remain confidential unless explicitly waived in writing by the client.",
  },
  {
    title: "Independence",
    description:
      "We maintain complete independence in our counsel. We do not accept engagements where pre-existing relationships could compromise objectivity.",
  },
  {
    title: "Conflicts",
    description:
      "We conduct thorough conflict assessments before engagement. We decline matters where potential conflicts cannot be clearly resolved.",
  },
];

export default function PrincipalsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-1 pt-20">
        {/* Header */}
        <section className="border-b border-border/50">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 py-24 lg:py-32">
            <div className="max-w-3xl">
              <h1 className="text-xs uppercase tracking-widest text-muted-foreground mb-6">
                Principals
              </h1>
              <p className="font-serif text-3xl md:text-4xl lg:text-5xl leading-tight text-balance">
                Judgment shaped by responsibility.
              </p>
              <p className="mt-8 text-muted-foreground leading-relaxed max-w-2xl">
                Our principals have held positions of consequence in government,
                defense, finance, and international organizations. They advise
                from experience, not theory.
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
                    <span className="font-serif text-4xl lg:text-5xl text-muted-foreground/30 block mb-4">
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
                <div key={standard.title} className="space-y-4">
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
