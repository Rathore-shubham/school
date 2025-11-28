import { Star, User } from "lucide-react";

const Reviews = () => {
  const reviews = [
    {
      name: "Priya Sharma",
      rating: 5,
      comment: "The teachers at Sapling Shaping Kids are so caring and cooperative. My daughter has learned so much in just a few months. Highly recommended!",
      date: "2 months ago",
    },
    {
      name: "Rahul Verma",
      rating: 5,
      comment: "Excellent preschool with great ambience and well-maintained facilities. The staff goes above and beyond to ensure children are comfortable and learning.",
      date: "3 months ago",
    },
    {
      name: "Anjali Patel",
      rating: 5,
      comment: "My son loves going to school every day! The creative activities and individual attention have really boosted his confidence. Thank you, team!",
      date: "1 month ago",
    },
    {
      name: "Vikram Singh",
      rating: 5,
      comment: "Great communication with parents and a very safe, clean environment. We're extremely happy with our decision to enroll our child here.",
      date: "4 months ago",
    },
    {
      name: "Neha Gupta",
      rating: 4,
      comment: "Very good preschool with caring teachers. The learning pace is impressive and the school keeps parents well-informed about their child's progress.",
      date: "2 months ago",
    },
  ];

  return (
    <section id="reviews" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Parent Reviews
          </h2>
          <div className="w-24 h-1 bg-gradient-mint mx-auto rounded-full mb-6"></div>
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="flex">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} className="w-6 h-6 fill-accent text-accent" />
              ))}
            </div>
            <span className="text-2xl font-bold text-foreground">4.8</span>
          </div>
          <p className="text-lg text-muted-foreground">
            Based on 60+ Google reviews from happy parents
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="bg-card rounded-2xl p-6 shadow-soft hover:shadow-card transition-all duration-300 animate-scale-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-mint rounded-full flex items-center justify-center">
                  <User className="w-6 h-6 text-primary-foreground" />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-foreground">{review.name}</h4>
                  <p className="text-xs text-muted-foreground">{review.date}</p>
                </div>
              </div>

              <div className="flex mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < review.rating
                        ? "fill-accent text-accent"
                        : "fill-muted text-muted"
                    }`}
                  />
                ))}
              </div>

              <p className="text-sm text-muted-foreground leading-relaxed">
                "{review.comment}"
              </p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="https://www.google.com/maps/place/Sapling+Shaping+Kids/@22.6928358,75.8859163,17z"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-medium transition-colors"
          >
            Read all reviews on Google
            <Star className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Reviews;
