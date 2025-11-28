import { Button } from "@/components/ui/button";
import { Phone, FileText, ArrowDown } from "lucide-react";
import heroImage from "@/assets/hero-kids.jpg";

const Hero = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-hero">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10"></div>
      
      <div className="container mx-auto px-4 py-24 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="text-center lg:text-left space-y-6 animate-fade-in">
            <div className="inline-block">
              <span className="inline-flex items-center px-4 py-2 bg-accent/30 rounded-full text-sm font-medium text-accent-foreground">
                ⭐ 4.8 Rating • 60+ Happy Parents
              </span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
              Sapling Shaping Kids
              <span className="block text-primary mt-2">Where Little Minds Blossom</span>
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl">
              Nurturing preschool offering holistic learning, creativity, fun activities, and supportive teachers in a safe, loving environment.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
              <Button
                onClick={() => window.open("tel:+919770967699", "_self")}
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 text-base px-8"
              >
                <Phone className="w-5 h-5 mr-2" />
                Call Now
              </Button>
              
              <Button
                onClick={() => scrollToSection("contact")}
                size="lg"
                variant="outline"
                className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground text-base px-8"
              >
                <FileText className="w-5 h-5 mr-2" />
                Admission Enquiry
              </Button>
              
              <Button
                onClick={() => scrollToSection("about")}
                size="lg"
                variant="outline"
                className="text-base px-8"
              >
                Know More
              </Button>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative animate-scale-in">
            <div className="absolute inset-0 bg-gradient-peach rounded-[2rem] blur-3xl opacity-30"></div>
            <img
              src={heroImage}
              alt="Happy children learning and playing at Sapling Shaping Kids preschool"
              className="relative rounded-[2rem] shadow-card w-full h-auto object-cover"
            />
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ArrowDown className="w-6 h-6 text-primary" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
