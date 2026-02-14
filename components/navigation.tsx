"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useState } from "react";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/capabilities", label: "Capabilities" },
  { href: "/approach", label: "Approach" },
  { href: "/principals", label: "Principals" },
  { href: "/contact", label: "Contact" },
];

export function Navigation() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border/50">
      {/* Top Banner with Flag */}
      <div className="border-b border-border/30 bg-secondary/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-1.5">
          <div className="flex items-center justify-center gap-2">
            <svg
              className="w-3.5 h-2.5"
              viewBox="0 0 7410 3900"
              xmlns="http://www.w3.org/2000/svg"
            >
              <clipPath id="s">
                <path d="M0,0 v3900 h7410 v-3900 z" />
              </clipPath>
              <clipPath id="t">
                <path d="M3705,1950 h3705 v1950 h-3705 z" />
              </clipPath>
              <path d="M0,0 v3900 h7410 v-3900 z" fill="#b22234" />
              <path
                d="M0,300 h7410 v600 h-7410 z M0,900 h7410 v600 h-7410 z M0,1500 h7410 v600 h-7410 z M0,2100 h7410 v600 h-7410 z M0,2700 h7410 v600 h-7410 z M0,3300 h7410 v600 h-7410 z"
                fill="#fff"
              />
              <path d="M0,0 h2964 v2100 h-2964 z" fill="#3c3b6b" />
            </svg>
            <p className="text-[10px] uppercase tracking-widest text-muted-foreground">
              PRAXIS-Casion Defense Technologies
            </p>
          </div>
        </div>
      </div>

      <nav className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo - Significantly larger */}
          <Link href="/" className="flex items-center gap-2">
            <span className="font-serif text-2xl lg:text-3xl tracking-tight text-foreground">
              Praxis Casion
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.slice(1).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "text-sm tracking-wide transition-colors duration-200",
                  pathname === item.href
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="md:hidden p-2 text-muted-foreground hover:text-foreground transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {mobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-border/50">
            <div className="flex flex-col gap-4">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "text-sm tracking-wide transition-colors duration-200 py-2",
                    pathname === item.href
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
