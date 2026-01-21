"use client";

import React from "react"

import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { useState } from "react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    organization: "",
    context: "",
    secure: false,
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In production, this would submit to a secure endpoint
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-1 pt-20">
        {/* Header */}
        <section className="border-b border-border/50">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 py-24 lg:py-32">
            <div className="max-w-3xl">
              <h1 className="text-xs uppercase tracking-widest text-muted-foreground mb-6">
                Contact
              </h1>
              <p className="font-serif text-3xl md:text-4xl lg:text-5xl leading-tight text-balance">
                Request a conversation.
              </p>
              <p className="mt-8 text-muted-foreground leading-relaxed max-w-2xl">
                We do not pursue volume. Engagements begin with a confidential
                conversation to assess mutual fit. Initial discussions are
                without obligation.
              </p>
            </div>
          </div>
        </section>

        {/* Form Section */}
        <section className="border-b border-border/50">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
              {/* Gatekeeping Language */}
              <div className="space-y-6">
                <h2 className="font-serif text-xl lg:text-2xl text-foreground">
                  Before you reach out
                </h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    We work with a limited number of principals on matters where
                    judgment, timing, and discretion determine outcome.
                  </p>
                  <p>
                    We do not provide general consulting services. We do not
                    respond to speculative inquiries or requests for proposals.
                  </p>
                  <p>
                    If your matter requires coordinated action under uncertainty,
                    or if you face a situation where standard approaches have
                    failed or will fail, we welcome your inquiry.
                  </p>
                </div>

                <div className="pt-6 border-t border-border/50">
                  <h3 className="text-sm font-medium text-foreground mb-3">
                    Response Timing
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    We review all inquiries personally. You will receive a
                    response within five business days indicating whether we can
                    be of assistance.
                  </p>
                </div>
              </div>

              {/* Form */}
              <div>
                {submitted ? (
                  <div className="bg-secondary/50 p-8 space-y-4">
                    <h3 className="font-serif text-xl text-foreground">
                      Inquiry received.
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      We will review your inquiry and respond within five
                      business days. All communications are treated as
                      confidential.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                      <label
                        htmlFor="name"
                        className="text-sm text-foreground block"
                      >
                        Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        required
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        className="w-full bg-secondary/50 border border-border px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-accent"
                        placeholder="Your name"
                      />
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="organization"
                        className="text-sm text-foreground block"
                      >
                        Organization{" "}
                        <span className="text-muted-foreground">(optional)</span>
                      </label>
                      <input
                        type="text"
                        id="organization"
                        value={formData.organization}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            organization: e.target.value,
                          })
                        }
                        className="w-full bg-secondary/50 border border-border px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-accent"
                        placeholder="Your organization"
                      />
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="context"
                        className="text-sm text-foreground block"
                      >
                        Context
                      </label>
                      <textarea
                        id="context"
                        required
                        rows={4}
                        value={formData.context}
                        onChange={(e) =>
                          setFormData({ ...formData, context: e.target.value })
                        }
                        className="w-full bg-secondary/50 border border-border px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-accent resize-none"
                        placeholder="Brief description of the matter. Include only what is necessary to assess fit."
                      />
                    </div>

                    <div className="flex items-start gap-3">
                      <input
                        type="checkbox"
                        id="secure"
                        checked={formData.secure}
                        onChange={(e) =>
                          setFormData({ ...formData, secure: e.target.checked })
                        }
                        className="mt-1 w-4 h-4 bg-secondary/50 border border-border text-accent focus:ring-accent"
                      />
                      <label
                        htmlFor="secure"
                        className="text-sm text-muted-foreground"
                      >
                        I require secure communication. Please provide
                        alternative contact methods in your response.
                      </label>
                    </div>

                    <div className="pt-4">
                      <button
                        type="submit"
                        className="inline-flex items-center gap-2 px-6 py-3 bg-foreground text-background text-sm tracking-wide hover:bg-foreground/90 transition-colors duration-200"
                      >
                        Submit inquiry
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
                      </button>
                    </div>

                    <p className="text-xs text-muted-foreground pt-4">
                      All inquiries are confidential. We do not share contact
                      information with third parties.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Alternative Contact */}
        <section className="bg-secondary/30">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-24">
            <div className="max-w-2xl">
              <h2 className="text-xs uppercase tracking-widest text-muted-foreground mb-4">
                Referrals
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                If you have been referred by an existing client or principal,
                please indicate this in your inquiry. Referred matters receive
                priority review.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
