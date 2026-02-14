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
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-2">
          <div className="flex items-center justify-center gap-2.5">
            <svg
              className="w-4 h-3"
              viewBox="0 0 960 630"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Red stripes */}
              <rect width="960" height="630" fill="#b22234" />
              {/* White stripes */}
              <rect y="60" width="960" height="60" fill="#fff" />
              <rect y="180" width="960" height="60" fill="#fff" />
              <rect y="300" width="960" height="60" fill="#fff" />
              <rect y="420" width="960" height="60" fill="#fff" />
              <rect y="540" width="960" height="60" fill="#fff" />
              {/* Blue canton */}
              <rect width="384" height="315" fill="#3c3b6b" />
              {/* Stars - 6 visible stars in simplified pattern */}
              <circle cx="75" cy="55" r="11" fill="#fff" />
              <circle cx="190" cy="55" r="11" fill="#fff" />
              <circle cx="305" cy="55" r="11" fill="#fff" />
              <circle cx="75" cy="155" r="11" fill="#fff" />
              <circle cx="190" cy="155" r="11" fill="#fff" />
              <circle cx="305" cy="155" r="11" fill="#fff" />
              <circle cx="75" cy="255" r="11" fill="#fff" />
              <circle cx="190" cy="255" r="11" fill="#fff" />
              <circle cx="305" cy="255" r="11" fill="#fff" />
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
