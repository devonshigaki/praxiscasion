"use client";

import React from "react";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { useState } from "react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    organization: "",
    email: "",
    phone: "",
    context: "",
    inquiryType: "partnership",
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      
      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Failed to submit");
      }
      
      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to submit. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-1 pt-24">
        {/* Header */}
        <section className="border-b border-border/50">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 py-24 lg:py-32">
            <div className="max-w-3xl">
              <h1 className="text-xs uppercase tracking-widest text-muted-foreground mb-6">
                Contact
              </h1>
              <p className="font-serif text-3xl md:text-4xl lg:text-5xl leading-tight text-balance">
                Start a conversation.
              </p>
              <p className="mt-8 text-muted-foreground leading-relaxed max-w-2xl">
                For partnership inquiries, contract discussions, or strategic engagement opportunities, please complete the form below. Our team will respond within two business days.
              </p>
            </div>
          </div>
        </section>

        {/* Form Section */}
        <section className="border-b border-border/50">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
              {/* Inquiry Types */}
              <div className="space-y-8">
                <div className="space-y-6">
                  <h2 className="font-serif text-xl lg:text-2xl text-foreground">
                    How We Can Help
                  </h2>
                  <div className="space-y-4 text-muted-foreground leading-relaxed">
                    <div className="p-4 border border-border/50 bg-secondary/20">
                      <h3 className="text-foreground font-medium mb-2">Partnership Inquiries</h3>
                      <p className="text-sm">For organizations seeking to integrate our capabilities into mission-critical programs.</p>
                    </div>
                    <div className="p-4 border border-border/50 bg-secondary/20">
                      <h3 className="text-foreground font-medium mb-2">Contract Opportunities</h3>
                      <p className="text-sm">For government program offices and prime contractors exploring teaming arrangements.</p>
                    </div>
                    <div className="p-4 border border-border/50 bg-secondary/20">
                      <h3 className="text-foreground font-medium mb-2">Venture Integration</h3>
                      <p className="text-sm">For technology companies seeking pathways to federal adoption.</p>
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-border/50">
                  <h3 className="text-sm font-medium text-foreground mb-3">
                    Response Commitment
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    All inquiries are reviewed by our principals team. You will receive a response within two business days with next steps or a scheduled discussion.
                  </p>
                </div>
              </div>

              {/* Form */}
              <div>
                {submitted ? (
                  <div className="bg-accent/10 border border-accent/30 p-8 space-y-4">
                    <h3 className="font-serif text-xl text-foreground">
                      Inquiry received.
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Thank you for your interest in Praxis Casion. Our team will review your inquiry and respond within two business days.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {error && (
                      <div className="p-4 border border-destructive/50 bg-destructive/10 text-destructive text-sm">
                        {error}
                      </div>
                    )}
                    
                    <div className="space-y-2">
                      <label
                        htmlFor="inquiryType"
                        className="text-sm text-foreground block"
                      >
                        Inquiry Type
                      </label>
                      <select
                        id="inquiryType"
                        value={formData.inquiryType}
                        onChange={(e) =>
                          setFormData({ ...formData, inquiryType: e.target.value })
                        }
                        className="w-full bg-secondary/50 border border-border px-4 py-3 text-foreground focus:outline-none focus:ring-1 focus:ring-accent"
                      >
                        <option value="partnership">Partnership Inquiry</option>
                        <option value="contract">Contract Opportunity</option>
                        <option value="venture">Venture Integration</option>
                        <option value="other">Other</option>
                      </select>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                          Organization
                        </label>
                        <input
                          type="text"
                          id="organization"
                          required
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
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label
                          htmlFor="email"
                          className="text-sm text-foreground block"
                        >
                          Email
                        </label>
                        <input
                          type="email"
                          id="email"
                          required
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          className="w-full bg-secondary/50 border border-border px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-accent"
                          placeholder="you@organization.com"
                        />
                      </div>

                      <div className="space-y-2">
                        <label
                          htmlFor="phone"
                          className="text-sm text-foreground block"
                        >
                          Phone{" "}
                          <span className="text-muted-foreground">(optional)</span>
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          value={formData.phone}
                          onChange={(e) =>
                            setFormData({ ...formData, phone: e.target.value })
                          }
                          className="w-full bg-secondary/50 border border-border px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-accent"
                          placeholder="+1 (555) 000-0000"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="context"
                        className="text-sm text-foreground block"
                      >
                        Mission Context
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
                        placeholder="Describe your mission requirements, timeline, and how we might support your objectives."
                      />
                    </div>

                    <div className="pt-4">
                      <button
                        type="submit"
                        disabled={submitting}
                        className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-foreground text-background text-sm tracking-wide hover:bg-foreground/90 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {submitting ? "Submitting..." : "Submit Inquiry"}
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
                      Your information is handled securely and will not be shared with third parties. By submitting, you agree to be contacted regarding your inquiry.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Additional Info */}
        <section className="bg-secondary/20">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-24">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h2 className="text-xs uppercase tracking-widest text-muted-foreground mb-4">
                  General Inquiries
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  For general information about Praxis Casion Defense Technologies, please use the form above or reach out through official channels.
                </p>
              </div>
              <div>
                <h2 className="text-xs uppercase tracking-widest text-muted-foreground mb-4">
                  Careers
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  We are always interested in connecting with professionals who share our commitment to mission success. Include "Career Inquiry" in your submission.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
