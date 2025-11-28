import { Baby, Sprout, GraduationCap, Palette, Activity, Users } from "lucide-react";

const Programs = () => {
  const programs = [
    {
      icon: Baby,
      title: "Playgroup",
      age: "1.5 - 2.5 years",
      description: "Gentle introduction to social learning through play, sensory activities, and exploration.",
      color: "bg-gradient-peach",
    },
    {
      icon: Sprout,
      title: "Nursery",
      age: "2.5 - 3.5 years",
      description: "Building foundational skills through stories, rhymes, hands-on activities, and creativity.",
      color: "bg-gradient-mint",
    },
    {
      icon: GraduationCap,
      title: "Kindergarten",
      age: "3.5 - 5.5 years",
      description: "Pre-primary education focusing on literacy, numeracy, and school readiness.",
      color: "bg-gradient-lavender",
    },
    {
      icon: Activity,
      title: "Activity-Based Learning",
      age: "All ages",
      description: "Hands-on experiments, project work, and experiential learning for better retention.",
      color: "bg-accent/20",
    },
    {
      icon: Palette,
      title: "Creativity & Art Zone",
      age: "All ages",
      description: "Painting, crafts, music, dance, and drama to nurture creative expression.",
      color: "bg-secondary/30",
    },
    {
      icon: Users,
      title: "Physical Development",
      age: "All ages",
      description: "Outdoor games, yoga, sports, and motor skill activities for healthy growth.",
      color: "bg-primary/20",
    },
  ];

  return (
    <section id="programs" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Our Programs
          </h2>
          <div className="w-24 h-1 bg-gradient-mint mx-auto rounded-full mb-6"></div>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Comprehensive learning programs tailored to every stage of your child's early development
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((program, index) => (
            <div
              key={index}
              className="group bg-card rounded-2xl p-8 shadow-soft hover:shadow-card transition-all duration-300 animate-scale-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className={`w-16 h-16 ${program.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <program.icon className="w-8 h-8 text-foreground" />
              </div>
              
              <h3 className="text-xl font-bold text-foreground mb-2">
                {program.title}
              </h3>
              
              <p className="text-sm font-medium text-primary mb-3">
                {program.age}
              </p>
              
              <p className="text-sm text-muted-foreground leading-relaxed">
                {program.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Programs;
