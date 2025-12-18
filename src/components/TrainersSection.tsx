import { Instagram, Star } from "lucide-react";

const trainers = [
  {
    name: "Alex Rivera",
    specialty: "Strength & Conditioning",
    image: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=400&q=80",
    rating: 4.9,
    clients: 234,
  },
  {
    name: "Sarah Chen",
    specialty: "HIIT & Cardio",
    image: "https://images.unsplash.com/photo-1594381898411-846e7d193883?w=400&q=80",
    rating: 4.8,
    clients: 189,
  },
  {
    name: "Marcus Johnson",
    specialty: "Bodybuilding",
    image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=400&q=80",
    rating: 5.0,
    clients: 312,
  },
  {
    name: "Emma Wilson",
    specialty: "Yoga & Flexibility",
    image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=400&q=80",
    rating: 4.9,
    clients: 156,
  },
];

const TrainersSection = () => {
  return (
    <section id="trainers" className="py-20 lg:py-32 bg-secondary/30">
      <div className="container">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-primary font-semibold uppercase tracking-wider text-sm">Our Team</span>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl mt-4 mb-6">
            MEET YOUR <span className="text-gradient">TRAINERS</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Work with certified professionals who are dedicated to helping you achieve your fitness goals.
          </p>
        </div>

        {/* Trainers Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trainers.map((trainer, index) => (
            <div
              key={trainer.name}
              className="group relative bg-card rounded-2xl overflow-hidden border border-border hover:border-primary/50 transition-all duration-300 hover:-translate-y-2"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Image */}
              <div className="aspect-[3/4] overflow-hidden">
                <img
                  src={trainer.image}
                  alt={trainer.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
              </div>

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="flex items-center gap-2 mb-2">
                  <Star className="w-4 h-4 text-primary fill-primary" />
                  <span className="text-sm font-medium">{trainer.rating}</span>
                  <span className="text-muted-foreground text-sm">({trainer.clients} clients)</span>
                </div>
                <h3 className="font-display text-2xl">{trainer.name}</h3>
                <p className="text-muted-foreground text-sm">{trainer.specialty}</p>

                {/* Social - appears on hover */}
                <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button className="w-10 h-10 bg-primary/20 hover:bg-primary rounded-full flex items-center justify-center transition-colors">
                    <Instagram className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrainersSection;
