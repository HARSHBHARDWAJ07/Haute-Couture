import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Gallery from "@/components/Gallery";
import Lookbook from "@/components/Lookbook";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <div className="pt-20">
        <Hero />
        <Gallery />
        <Lookbook />
        <About />
        <Contact />
        <Footer />
      </div>
    </div>
  );
};

export default Index;
