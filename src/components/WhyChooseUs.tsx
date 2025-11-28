import { Star, Heart, Shield, Sparkles, Users, MessageCircle } from "lucide-react";

const WhyChooseUs = () => {
  const features = [
    {
      icon: Star,
      title: "4.8★ Google Rating",
      description: "Consistently high ratings from 60+ satisfied parents",
    },
    {
      icon: Heart,
      title: "Caring & Cooperative Teachers",
      description: "Teachers go above and beyond for every child's success",
    },
    {
      icon: Shield,
      title: "Safe & Clean Campus",
      description: "Impressive ambience with well-maintained facilities",
    },
    {
      icon: Sparkles,
      title: "Creative Learning Activities",
      description: "Fast learning through engaging, hands-on experiences",
    },
    {
      icon: Users,
      title: "Individual Attention",
      description: "Small class sizes ensure personalized care and focus",
    },
    {
      icon: MessageCircle,
      title: "Strong Parent-School Communication",
      description: "Regular updates and open dialogue with parents",
    },
  ];

  return (
    <section id="why-us" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Why Parents Choose Us
          </h2>
          <div className="w-24 h-1 bg-gradient-mint mx-auto rounded-full mb-6"></div>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Real reasons from real parents who trust us with their children's early education
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-card rounded-2xl p-8 shadow-soft hover:shadow-card transition-all duration-300 animate-scale-in border border-border/50"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-14 h-14 bg-gradient-mint rounded-xl flex items-center justify-center mb-5">
                <feature.icon className="w-7 h-7 text-primary-foreground" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        <div className="bg-gradient-peach rounded-3xl p-8 md:p-12 animate-fade-in">
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-6">
              What Parents Say
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-card/50 backdrop-blur-sm rounded-xl p-6">
                <p className="text-sm font-medium text-foreground italic">
                  "Teachers go above and beyond"
                </p>
              </div>
              <div className="bg-card/50 backdrop-blur-sm rounded-xl p-6">
                <p className="text-sm font-medium text-foreground italic">
                  "Fast learning & good staff"
                </p>
              </div>
              <div className="bg-card/50 backdrop-blur-sm rounded-xl p-6">
                <p className="text-sm font-medium text-foreground italic">
                  "Ambience & arrangements are impressive"
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
