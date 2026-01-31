import { motion } from "framer-motion";
import { Sparkles, Heart, Ruler } from "lucide-react";

const values = [
  {
    icon: Sparkles,
    title: "Innovation",
    description: "Pushing boundaries while honoring tradition",
  },
  {
    icon: Heart,
    title: "Passion",
    description: "Every piece tells a story of dedication",
  },
  {
    icon: Ruler,
    title: "Craftsmanship",
    description: "Meticulous attention to every detail",
  },
];

const About = () => {
  return (
    <section className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-6">
        {/* Bio Section */}
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-2 md:order-1"
          >
            <h2 className="text-4xl md:text-6xl font-serif font-bold mb-6">
              The Vision
            </h2>
            <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
              <p>
                Founded on the principles of timeless elegance and contemporary innovation,
                our atelier represents the pinnacle of haute couture craftsmanship.
              </p>
              <p>
                Each piece is meticulously crafted by master artisans, blending traditional
                techniques with modern design sensibilities to create garments that
                transcend seasonal trends.
              </p>
              <p>
                Our commitment to excellence extends beyond aesthetics—we believe in
                sustainable practices, ethical sourcing, and creating pieces that become
                cherished heirlooms.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-1 md:order-2"
          >
            <div className="relative aspect-[3/4] rounded-sm overflow-hidden">
              <img
                src="/aboutpage.png"
                alt="Atelier workspace"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent" />
            </div>
          </motion.div>
        </div>

        {/* Values */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <h3 className="text-3xl md:text-5xl font-serif font-bold text-center mb-16">
            Our Values
          </h3>
          
          <div className="grid md:grid-cols-3 gap-12">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center group"
              >
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="inline-flex items-center justify-center w-16 h-16 mb-6 rounded-sm bg-accent/10 group-hover:bg-accent/20 transition-colors"
                >
                  <value.icon className="w-8 h-8 text-accent" />
                </motion.div>
                <h4 className="text-xl font-serif font-bold mb-3">{value.title}</h4>
                <p className="text-muted-foreground">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto"
        >
          <h3 className="text-3xl md:text-5xl font-serif font-bold text-center mb-16">
            Journey
          </h3>

          <div className="space-y-12">
            {[
              { year: "2018", event: "Atelier founded with a vision for modern luxury" },
              { year: "2020", event: "First runway show at Paris Fashion Week" },
              { year: "2022", event: "Sustainability certification achieved" },
              { year: "2024", event: "Expansion to international markets" },
            ].map((milestone, index) => (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="flex gap-8 items-start group"
              >
                <div className="flex-shrink-0 w-24 text-right">
                  <span className="text-2xl font-serif font-bold text-accent">
                    {milestone.year}
                  </span>
                </div>
                <div className="flex-shrink-0 w-px h-full bg-border group-hover:bg-accent transition-colors" />
                <div className="flex-1 pt-1">
                  <p className="text-lg text-muted-foreground">{milestone.event}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
