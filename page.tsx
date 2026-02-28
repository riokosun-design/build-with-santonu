import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { PortfolioSection } from "@/components/sections/PortfolioSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { BlogSection } from "@/components/sections/BlogSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">
      <Navigation />
      
      <div className="flex-1">
        <HeroSection />
        <PortfolioSection />
        <ServicesSection />
        <AboutSection />
        <BlogSection />
        <ContactSection />
      </div>
      
      <Footer />
    </main>
  );
}
