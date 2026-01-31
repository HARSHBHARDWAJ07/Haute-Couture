import { useState } from "react";
import { motion } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface GalleryItem {
  id: number;
  title: string;
  category: string;
  year: string;
  image: string;
}

const galleryItems: GalleryItem[] = [
  { id: 1, title: "Evening Elegance", category: "evening", year: "2024", image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&h=1200&fit=crop" },
  { id: 2, title: "Street Luxe", category: "street", year: "2024", image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&h=1200&fit=crop" },
  { id: 3, title: "Couture Dreams", category: "couture", year: "2024", image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&h=1200&fit=crop" },
  { id: 4, title: "Modern Minimalism", category: "editorial", year: "2024", image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&h=1200&fit=crop" },
  { id: 5, title: "Urban Chic", category: "street", year: "2024", image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&h=1200&fit=crop" },
  { id: 6, title: "Royal Affair", category: "couture", year: "2024", image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=800&h=1200&fit=crop" },
];

const Gallery = () => {
  const [activeTab, setActiveTab] = useState("all");

  const filteredItems = activeTab === "all"
    ? galleryItems
    : galleryItems.filter(item => item.category === activeTab);

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <section id="gallery" className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-serif font-bold mb-4">
            Collection
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore our curated selection of haute couture and ready-to-wear pieces
          </p>
        </motion.div>

        <Tabs defaultValue="all" className="w-full" onValueChange={setActiveTab}>
          <TabsList className="w-full max-w-md sm:max-w-xl md:max-w-2xl mx-auto mb-12 bg-muted/50 flex-wrap gap-2 justify-center">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="couture">Couture</TabsTrigger>
            <TabsTrigger value="evening">Evening</TabsTrigger>
            <TabsTrigger value="street">Street</TabsTrigger>
            <TabsTrigger value="editorial">Editorial</TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab}>
            <motion.div
              variants={container}
              initial="hidden"
              animate="show"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredItems.map((galleryItem) => (
                <motion.div
                  key={galleryItem.id}
                  variants={item}
                  whileHover={{ y: -8 }}
                  className="group relative overflow-hidden rounded-sm cursor-pointer"
                >
                  <div className="aspect-[3/4] relative">
                    <img
                      src={galleryItem.image}
                      alt={galleryItem.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="absolute bottom-0 left-0 right-0 p-6 text-primary-foreground transform translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                      <h3 className="text-xl font-serif font-bold mb-1">
                        {galleryItem.title}
                      </h3>
                      <p className="text-sm uppercase tracking-wider opacity-80">
                        {galleryItem.year}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
};

export default Gallery;
