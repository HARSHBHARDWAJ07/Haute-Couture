import Navigation from "@/components/Navigation";
import Lookbook from "@/components/Lookbook";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";

const LookbookPage = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="pt-20"
      >
        <Lookbook />
      </motion.div>
      <Footer />
    </div>
  );
};

export default LookbookPage;
