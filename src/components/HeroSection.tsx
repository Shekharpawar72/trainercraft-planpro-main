import { ArrowRight, Dumbbell, Users, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-hero-gradient" />
      
      {/* Decorative elements */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />

      <div className="container relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="flex flex-col gap-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-secondary rounded-full w-fit animate-slide-up">
              <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
              <span className="text-sm text-muted-foreground font-medium">Transform Your Body Today</span>
            </div>

            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl xl:text-8xl leading-none animate-slide-up animate-delay-100">
              TRAIN WITH
              <span className="text-gradient block">ELITE COACHES</span>
            </h1>

            <p className="text-lg text-muted-foreground max-w-lg animate-slide-up animate-delay-200">
              Get personalized fitness plans, expert guidance, and real results. 
              Join thousands transforming their lives with our world-class trainers.
            </p>

            <div className="flex flex-wrap gap-4 animate-slide-up animate-delay-300">
              <Button variant="hero" size="xl">
                Start Free Trial
                <ArrowRight className="ml-2" />
              </Button>
              <Button variant="heroOutline" size="xl">
                View Plans
              </Button>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-8 pt-8 border-t border-border animate-slide-up animate-delay-400">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="font-display text-2xl">10K+</p>
                  <p className="text-sm text-muted-foreground">Active Members</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center">
                  <Dumbbell className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="font-display text-2xl">50+</p>
                  <p className="text-sm text-muted-foreground">Expert Trainers</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="font-display text-2xl">200+</p>
                  <p className="text-sm text-muted-foreground">Workout Plans</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Content - Hero Visual */}
          <div className="relative hidden lg:block">
            <div className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden shadow-card">
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10" />
              <img
                src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80"
                alt="Fitness training"
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Floating card */}
            <div className="absolute -left-8 bottom-20 bg-card border border-border rounded-xl p-4 shadow-card animate-float">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
                  <span className="text-2xl">🔥</span>
                </div>
                <div>
                  <p className="font-semibold text-foreground">Weekly Goal</p>
                  <p className="text-sm text-muted-foreground">5/7 workouts done</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
