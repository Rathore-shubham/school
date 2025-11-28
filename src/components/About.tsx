import { Star, Heart, Users, Shield } from "lucide-react";

const About = () => {
  const features = [
    {
      icon: Star,
      title: "4.8★ Google Rating",
      description: "60+ reviews from happy parents",
    },
    {
      icon: Heart,
      title: "Holistic Growth",
      description: "Focus on creativity & confidence building",
    },
    {
      icon: Users,
      title: "Experienced Teachers",
      description: "Caring & cooperative staff",
    },
    {
      icon: Shield,
      title: "Safe Environment",
      description: "Clean, supportive campus",
    },
  ];

  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            About Sapling Shaping Kids
          </h2>
          <div className="w-24 h-1 bg-gradient-mint mx-auto rounded-full mb-6"></div>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            A highly rated preschool in Indore committed to nurturing young minds through holistic learning, 
            creative exploration, and a safe, supportive environment.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-card rounded-2xl p-6 shadow-soft hover:shadow-card transition-all duration-300 animate-scale-in text-center"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-16 h-16 bg-gradient-mint rounded-full flex items-center justify-center mx-auto mb-4">
                <feature.icon className="w-8 h-8 text-primary-foreground" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        <div className="bg-gradient-lavender rounded-3xl p-8 md:p-12 animate-fade-in">
          <div className="max-w-4xl mx-auto">
            <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-6 text-center">
              Our Commitment to Excellence
            </h3>
            <div className="space-y-4 text-foreground/90">
              <p className="text-base md:text-lg leading-relaxed">
                At Sapling Shaping Kids, we believe every child is unique and deserves an environment 
                where they can grow, explore, and develop at their own pace. Our experienced and caring 
                teachers go above and beyond to ensure each child receives individual attention.
              </p>
              <p className="text-base md:text-lg leading-relaxed">
                We focus on holistic development through creative learning activities, physical development 
                programs, and a curriculum designed to build confidence, creativity, and critical thinking 
                skills from an early age.
              </p>
              <p className="text-base md:text-lg leading-relaxed">
                Our impressive ambience, clean facilities, and strong parent-school communication create 
                an atmosphere where children feel safe, loved, and excited to learn every day.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
