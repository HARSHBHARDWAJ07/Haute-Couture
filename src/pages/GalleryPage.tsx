import Navigation from "@/components/Navigation";
import Gallery from "@/components/Gallery";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";

const GalleryPage = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="pt-20"
      >
        <Gallery />
      </motion.div>
      <Footer />
    </div>
  );
};

export default GalleryPage;
