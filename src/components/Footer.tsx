import { Phone, Instagram, MapPin } from "lucide-react";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-foreground text-background py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-mint rounded-full flex items-center justify-center">
                <span className="text-2xl">🌱</span>
              </div>
              <div>
                <h3 className="text-lg font-bold">Sapling Shaping Kids</h3>
                <p className="text-xs text-background/70">Preschool & Kindergarten</p>
              </div>
            </div>
            <p className="text-sm text-background/80 leading-relaxed">
              Where little minds blossom. Nurturing young learners in a safe, creative, and supportive environment.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-base font-semibold mb-4">Quick Links</h4>
            <div className="space-y-2">
              <button
                onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
                className="block text-sm text-background/80 hover:text-background transition-colors"
              >
                About Us
              </button>
              <button
                onClick={() => document.getElementById("programs")?.scrollIntoView({ behavior: "smooth" })}
                className="block text-sm text-background/80 hover:text-background transition-colors"
              >
                Programs
              </button>
              <button
                onClick={() => document.getElementById("reviews")?.scrollIntoView({ behavior: "smooth" })}
                className="block text-sm text-background/80 hover:text-background transition-colors"
              >
                Reviews
              </button>
              <button
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                className="block text-sm text-background/80 hover:text-background transition-colors"
              >
                Contact
              </button>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-base font-semibold mb-4">Get in Touch</h4>
            <div className="space-y-3">
              <a
                href="tel:+919770967699"
                className="flex items-center gap-2 text-sm text-background/80 hover:text-background transition-colors"
              >
                <Phone className="w-4 h-4" />
                +91 97709 67699
              </a>
              <a
                href="https://www.instagram.com/saplingshapingkidsstar/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-background/80 hover:text-background transition-colors"
              >
                <Instagram className="w-4 h-4" />
                @saplingshapingkidsstar
              </a>
              <div className="flex items-start gap-2 text-sm text-background/80">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span className="leading-relaxed">
                  Silver Star City, Silicon City, Indore, MP 452012
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-background/20 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-background/70">
            © {new Date().getFullYear()} Sapling Shaping Kids. All rights reserved.
          </p>
          <button
            onClick={scrollToTop}
            className="text-sm text-background/80 hover:text-background transition-colors"
          >
            Back to Top ↑
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
