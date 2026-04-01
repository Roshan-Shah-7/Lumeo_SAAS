import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import ImpactMatrix from "@/components/ImpactMatrix";
import Pricing from "@/components/Pricing";
import PublicRoadmap from "@/components/PublicRoadmap";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <Hero />
      <Features />
      <ImpactMatrix />
      <Pricing />
      <PublicRoadmap />
      <CTA />
      <Footer />
    </main>
  );
}