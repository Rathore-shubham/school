import { Button } from "@/components/ui/button";
import { MapPin, Phone, Instagram, Mail } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Get in Touch
          </h2>
          <div className="w-24 h-1 bg-gradient-mint mx-auto rounded-full mb-6"></div>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Visit us, call us, or send an admission enquiry. We'd love to welcome your little one!
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Information */}
          <div className="space-y-6 animate-slide-in">
            <div className="bg-card rounded-2xl p-8 shadow-soft">
              <h3 className="text-xl font-bold text-foreground mb-6">
                Contact Information
              </h3>

              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-mint rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Address</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Plot No. 408, Shop No. 1 & 2<br />
                      Silver Star City, Silicon City<br />
                      Indore, Madhya Pradesh – 452012<br />
                      <span className="text-xs">(JRVP+7H, Indore)</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-peach rounded-xl flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-foreground" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Phone</h4>
                    <a
                      href="tel:+919770967699"
                      className="text-sm text-primary hover:text-primary/80 font-medium"
                    >
                      +91 97709 67699
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-lavender rounded-xl flex items-center justify-center flex-shrink-0">
                    <Instagram className="w-6 h-6 text-foreground" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Social Media</h4>
                    <a
                      href="https://www.instagram.com/saplingshapingkidsstar/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-primary hover:text-primary/80 font-medium"
                    >
                      @saplingshapingkidsstar
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 mt-8">
                <Button
                  onClick={() => window.open("tel:+919770967699", "_self")}
                  className="bg-primary text-primary-foreground hover:bg-primary/90 flex-1"
                >
                  <Phone className="w-4 h-4 mr-2" />
                  Tap to Call
                </Button>
                <Button
                  onClick={() => window.open("https://maps.app.goo.gl/your-google-maps-link", "_blank")}
                  variant="outline"
                  className="flex-1"
                >
                  <MapPin className="w-4 h-4 mr-2" />
                  Open in Maps
                </Button>
              </div>
            </div>

            <div className="bg-accent/20 rounded-2xl p-6 border border-accent/30">
              <h4 className="font-semibold text-foreground mb-3">Admission Enquiry</h4>
              <p className="text-sm text-muted-foreground mb-4">
                Ready to enroll your child? Call us directly or visit our campus for a tour and consultation.
              </p>
              <Button
                onClick={() => window.open("tel:+919770967699", "_self")}
                className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
              >
                <Phone className="w-4 h-4 mr-2" />
                Contact for Admission
              </Button>
            </div>
          </div>

          {/* Map */}
          <div className="animate-scale-in">
            <div className="bg-card rounded-2xl shadow-soft overflow-hidden h-full min-h-[500px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3680.3572842587736!2d75.88591631495697!3d22.692835829427!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3962fd1f4f8e8a8d%3A0x9a8d8d8d8d8d8d8d!2sSilicon%20City%2C%20Indore%2C%20Madhya%20Pradesh!5e0!3m2!1sen!2sin!4v1234567890123!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Sapling Shaping Kids Location Map"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
