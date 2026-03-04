import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-border/50 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <span className="font-serif text-xl tracking-tight text-foreground">
              Praxis Casion
            </span>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              Command the Future. Own the Advantage. Together, We Master the Mission.
            </p>
          </div>

          {/* Navigation */}
          <div className="space-y-4">
            <h3 className="text-xs uppercase tracking-widest text-muted-foreground">
              Navigation
            </h3>
            <nav className="flex flex-col gap-2">
              <Link
                href="/capabilities"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Capabilities
              </Link>
              <Link
                href="/approach"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Approach
              </Link>
              <Link
                href="/principals"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Principals
              </Link>
              <Link
                href="/contact"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Contact
              </Link>
            </nav>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="text-xs uppercase tracking-widest text-muted-foreground">
              Inquiries
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              For partnership and contract inquiries, please use our secure contact form.
            </p>
            <Link
              href="/contact"
              className="inline-block text-sm text-foreground hover:text-accent transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border/50 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted-foreground">
            PRAXIS-Casion Defense Technologies. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <button className="hover:text-foreground transition-colors font-medium text-foreground">English</button>
              <span>|</span>
              <button className="hover:text-foreground transition-colors">Español</button>
              <span>|</span>
              <button className="hover:text-foreground transition-colors">Français</button>
            </div>
            <Link
              href="/privacy"
              className="text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              Privacy
            </Link>
            <Link
              href="/terms"
              className="text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
