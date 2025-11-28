import { useState } from "react";

const Gallery = () => {
  // Placeholder images for gallery - in real implementation, these would be actual school photos
  const galleryImages = [
    {
      url: "https://images.unsplash.com/photo-1587616211892-4b0d1e2d9e9e?w=800",
      alt: "Colorful classroom with learning materials",
      category: "Classroom",
    },
    {
      url: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=800",
      alt: "Children engaged in creative activities",
      category: "Activities",
    },
    {
      url: "https://images.unsplash.com/photo-1560785496-3c9d27877182?w=800",
      alt: "Outdoor play area",
      category: "Play Area",
    },
    {
      url: "https://images.unsplash.com/photo-1596464716127-f2a82984de30?w=800",
      alt: "Art and craft session",
      category: "Art & Craft",
    },
    {
      url: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=800",
      alt: "Story time with teacher",
      category: "Learning",
    },
    {
      url: "https://images.unsplash.com/photo-1587616211892-4b0d1e2d9e9e?w=800",
      alt: "School event celebration",
      category: "Events",
    },
  ];

  return (
    <section id="gallery" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Our Gallery
          </h2>
          <div className="w-24 h-1 bg-gradient-mint mx-auto rounded-full mb-6"></div>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Glimpses of joyful learning, creative activities, and happy moments at Sapling Shaping Kids
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl shadow-soft hover:shadow-card transition-all duration-300 animate-scale-in aspect-square"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <img
                src={image.url}
                alt={image.alt}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="inline-block px-3 py-1 bg-primary text-primary-foreground text-xs font-medium rounded-full">
                    {image.category}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-sm text-muted-foreground">
            Follow us on{" "}
            <a
              href="https://www.instagram.com/saplingshapingkidsstar/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:text-primary/80 font-medium"
            >
              Instagram @saplingshapingkidsstar
            </a>
            {" "}for more updates!
          </p>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
