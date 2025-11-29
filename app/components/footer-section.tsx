import Link from "next/link"

export function FooterSection() {
  return (
    <footer className="w-full border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Logo and Brand Section */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
                <span className="text-sm font-bold text-primary-foreground">WD</span>
              </div>
              <span className="text-lg font-semibold text-foreground">WebDev Solutions</span>
            </div>
            <p className="text-sm text-muted-foreground">Building modern, responsive websites and applications.</p>
          </div>

          {/* Quick Links Section */}
          <div className="flex flex-col gap-4">
            <h3 className="text-sm font-semibold text-foreground">Quick Links</h3>
            <nav className="flex flex-col gap-2">
              <Link
                href="#home"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
              >
                Home
              </Link>
              <Link
                href="#services"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
              >
                Services
              </Link>
              <Link
                href="#pricing"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
              >
                Pricing
              </Link>
              <Link
                href="#contact"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
              >
                Contact
              </Link>
            </nav>
          </div>

          {/* Contact Section */}
          <div className="flex flex-col gap-4">
            <h3 className="text-sm font-semibold text-foreground">Get in Touch</h3>
            <div className="flex flex-col gap-2">
              <a
                href="mailto:info@webdevsolutions.com"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
              >
                info@webdevsolutions.com
              </a>
              <p className="text-sm text-muted-foreground">Ready to start your project? Contact us today.</p>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-xs text-muted-foreground">© 2025 WebDev Solutions. All rights reserved.</p>
            <div className="flex gap-6">
              <Link
                href="#privacy"
                className="text-xs text-muted-foreground hover:text-foreground transition-colors duration-200"
              >
                Privacy Policy
              </Link>
              <Link
                href="#terms"
                className="text-xs text-muted-foreground hover:text-foreground transition-colors duration-200"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
export default FooterSection;