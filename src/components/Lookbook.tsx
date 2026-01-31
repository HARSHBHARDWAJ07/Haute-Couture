import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const looks = [
  {
    id: 1,
    title: "Spring Awakening",
    description: "Delicate silhouettes inspired by nature's renewal",
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=1200&h=1600&fit=crop",
  },
  {
    id: 2,
    title: "Urban Renaissance",
    description: "Contemporary cuts meet classical elegance",
    image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=1200&h=1600&fit=crop",
  },
  {
    id: 3,
    title: "Midnight Reverie",
    description: "Dramatic evening wear with architectural precision",
    image: "https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?w=1200&h=1600&fit=crop",
  },
];

const Lookbook = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  return (
    <section ref={containerRef} className="py-24 md:py-32 bg-muted/30">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-serif font-bold mb-4">
            Lookbook
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A visual journey through our latest collection
          </p>
        </motion.div>

        <div className="space-y-32">
          {looks.map((look, index) => {
            const isEven = index % 2 === 0;
            
            return (
              <motion.div
                key={look.id}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className={`grid md:grid-cols-2 gap-12 items-center ${
                  isEven ? "" : "md:direction-rtl"
                }`}
              >
                <div className={isEven ? "md:order-1" : "md:order-2"}>
                  <motion.div
                    className="relative overflow-hidden rounded-sm aspect-[3/4]"
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.4 }}
                  >
                    <img
                      src={look.image}
                      alt={look.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent" />
                  </motion.div>
                </div>

                <div className={`${isEven ? "md:order-2" : "md:order-1"} space-y-6`}>
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? 30 : -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                  >
                    <h3 className="text-3xl md:text-5xl font-serif font-bold mb-4">
                      {look.title}
                    </h3>
                    <p className="text-lg text-muted-foreground leading-relaxed">
                      {look.description}
                    </p>
                    
                    <motion.div
                      className="mt-8 h-px bg-gradient-to-r from-accent to-transparent w-24"
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: 0.6 }}
                    />
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Lookbook;
