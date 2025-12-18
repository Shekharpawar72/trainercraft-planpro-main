import { Check, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

const plans = [
  {
    name: "Starter",
    price: 29,
    description: "Perfect for beginners starting their fitness journey",
    features: [
      "Access to 50+ workout videos",
      "Basic nutrition guide",
      "Community forum access",
      "Progress tracking",
    ],
    popular: false,
  },
  {
    name: "Pro",
    price: 59,
    description: "Most popular choice for serious fitness enthusiasts",
    features: [
      "Everything in Starter",
      "Personal trainer matching",
      "Custom workout plans",
      "Weekly check-ins",
      "Priority support",
      "Exclusive live sessions",
    ],
    popular: true,
  },
  {
    name: "Elite",
    price: 99,
    description: "For those who want the ultimate transformation",
    features: [
      "Everything in Pro",
      "1-on-1 daily coaching",
      "Custom meal plans",
      "24/7 trainer access",
      "Body composition analysis",
      "Supplement guidance",
      "Guaranteed results",
    ],
    popular: false,
  },
];

const PlansSection = () => {
  return (
    <section id="plans" className="py-20 lg:py-32">
      <div className="container">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-primary font-semibold uppercase tracking-wider text-sm">Pricing</span>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl mt-4 mb-6">
            CHOOSE YOUR <span className="text-gradient">PLAN</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Flexible plans designed to fit your goals and budget. Cancel anytime.
          </p>
        </div>

        {/* Plans Grid */}
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative bg-card-gradient rounded-2xl border ${
                plan.popular ? "border-primary shadow-glow" : "border-border"
              } p-8 flex flex-col`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <div className="flex items-center gap-1 bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-semibold">
                    <Zap className="w-4 h-4" />
                    Most Popular
                  </div>
                </div>
              )}

              {/* Plan Header */}
              <div className="text-center pb-8 border-b border-border">
                <h3 className="font-display text-3xl mb-2">{plan.name}</h3>
                <p className="text-muted-foreground text-sm mb-6">{plan.description}</p>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-muted-foreground">$</span>
                  <span className="font-display text-6xl">{plan.price}</span>
                  <span className="text-muted-foreground">/mo</span>
                </div>
              </div>

              {/* Features */}
              <ul className="py-8 space-y-4 flex-1">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <div className="w-5 h-5 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-3 h-3 text-primary" />
                    </div>
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <Button
                variant={plan.popular ? "hero" : "heroOutline"}
                size="lg"
                className="w-full"
              >
                Get Started
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PlansSection;
