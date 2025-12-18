import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import TrainersSection from "@/components/TrainersSection";
import PlansSection from "@/components/PlansSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <TrainersSection />
      <PlansSection />
      <Footer />
    </main>
  );
};

export default Index;
