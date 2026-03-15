import { useState } from "react";
import { motion } from "motion/react";
import { ScrollReveal } from "../components/ScrollReveal";
import { Lightbox } from "../components/Lightbox";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import Masonry from "react-responsive-masonry";

type Category = "All" | "Wedding" | "Pre-Wedding" | "Events" | "Portrait" | "Studio";

interface PortfolioImage {
  url: string;
  category: Category;
}

export function PortfolioPage() {
  const [selectedCategory, setSelectedCategory] = useState<Category>("All");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const portfolioImages: PortfolioImage[] = [
    { url: "https://images.unsplash.com/photo-1764593819705-8cc2cbd1cf84?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB3ZWRkaW5nJTIwcGhvdG9ncmFwaHklMjBicmlkZSUyMGdyb29tfGVufDF8fHx8MTc3MzQwOTI5OHww&ixlib=rb-4.1.0&q=80&w=1080", category: "Wedding" },
    { url: "https://images.unsplash.com/photo-1621797005670-3d6a13dbc566?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb21hbnRpYyUyMHByZS13ZWRkaW5nJTIwY291cGxlJTIwcGhvdG9ncmFwaHl8ZW58MXx8fHwxNzczNDA5Mjk4fDA&ixlib=rb-4.1.0&q=80&w=1080", category: "Pre-Wedding" },
    { url: "https://images.unsplash.com/photo-1767784097243-a3442bee2e9c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwZXZlbnQlMjBwaG90b2dyYXBoeSUyMHBhcnR5fGVufDF8fHx8MTc3MzQwOTI5OXww&ixlib=rb-4.1.0&q=80&w=1080", category: "Events" },
    { url: "https://images.unsplash.com/photo-1767439567636-792a76f6e4b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBwb3J0cmFpdCUyMHBob3RvZ3JhcGh5JTIwc3R1ZGlvfGVufDF8fHx8MTc3MzQwNzMzNnww&ixlib=rb-4.1.0&q=80&w=1080", category: "Portrait" },
    { url: "https://images.unsplash.com/photo-1771315022927-8a5952394e4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaW5lbWF0aWMlMjB3ZWRkaW5nJTIwY2VyZW1vbnklMjBwaG90b2dyYXBoeXxlbnwxfHx8fDE3NzM0MDkzMDB8MA&ixlib=rb-4.1.0&q=80&w=1080", category: "Wedding" },
    { url: "https://images.unsplash.com/photo-1549872063-e752dd3c88f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWF1dGlmdWwlMjBicmlkZSUyMHdlZGRpbmclMjBkcmVzc3xlbnwxfHx8fDE3NzM0MDkzMDB8MA&ixlib=rb-4.1.0&q=80&w=1080", category: "Wedding" },
    { url: "https://images.unsplash.com/photo-1621797005674-48e0150206da?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwY291cGxlJTIwcm9tYW50aWMlMjBzdW5zZXR8ZW58MXx8fHwxNzczNDA5MzAxfDA&ixlib=rb-4.1.0&q=80&w=1080", category: "Pre-Wedding" },
    { url: "https://images.unsplash.com/photo-1745848038063-bbb6fc8c8867?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBwaG90b2dyYXBoeSUyMHN0dWRpbyUyMGVxdWlwbWVudHxlbnwxfHx8fDE3NzMzNTIxMTJ8MA&ixlib=rb-4.1.0&q=80&w=1080", category: "Studio" },
    { url: "https://images.unsplash.com/photo-1764593822295-c6cfbf079298?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwY291cGxlJTIwZW5nYWdlbWVudCUyMHBob3RvZ3JhcGh5fGVufDF8fHx8MTc3MzQwOTMwMnww&ixlib=rb-4.1.0&q=80&w=1080", category: "Pre-Wedding" },
    { url: "https://images.unsplash.com/photo-1766043371268-7b301070d190?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvdXRkb29yJTIwd2VkZGluZyUyMHBob3RvZ3JhcGh5JTIwbmF0dXJlfGVufDF8fHx8MTc3MzQwOTMwMnww&ixlib=rb-4.1.0&q=80&w=1080", category: "Wedding" },
    { url: "https://images.unsplash.com/photo-1611086699165-3462914132c0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwbW9kZWwlMjBwb3J0cmFpdCUyMHBob3RvZ3JhcGh5fGVufDF8fHx8MTc3MzQwOTMwMnww&ixlib=rb-4.1.0&q=80&w=1080", category: "Portrait" },
    { url: "https://images.unsplash.com/photo-1768777276073-5ce676202c69?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwcmVjZXB0aW9uJTIwY2VsZWJyYXRpb24lMjBwaG90b2dyYXBoeXxlbnwxfHx8fDE3NzM0MDkzMDN8MA&ixlib=rb-4.1.0&q=80&w=1080", category: "Events" },
    { url: "https://images.unsplash.com/photo-1689600944138-da3b150d9cb8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBoZWFkc2hvdCUyMHBvcnRyYWl0JTIwYnVzaW5lc3N8ZW58MXx8fHwxNzczMzEzNjgzfDA&ixlib=rb-4.1.0&q=80&w=1080", category: "Portrait" },
    { url: "https://images.unsplash.com/photo-1665884304530-0788a0d5b7a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwcmluZ3MlMjBkZXRhaWxzJTIwcGhvdG9ncmFwaHl8ZW58MXx8fHwxNzczNDA5MzAzfDA&ixlib=rb-4.1.0&q=80&w=1080", category: "Wedding" },
    { url: "https://images.unsplash.com/photo-1743684821666-05b9c5046937?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmFkaXRpb25hbCUyMGluZGlhbiUyMHdlZGRpbmclMjBwaG90b2dyYXBoeXxlbnwxfHx8fDE3NzM0MDkzMDV8MA&ixlib=rb-4.1.0&q=80&w=1080", category: "Wedding" },
    { url: "https://images.unsplash.com/photo-1768467928774-0c369d85659c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3VwbGUlMjBraXNzaW5nJTIwcm9tYW50aWMlMjBwaG90b2dyYXBoeXxlbnwxfHx8fDE3NzM0MDkzMDR8MA&ixlib=rb-4.1.0&q=80&w=1080", category: "Pre-Wedding" },
    { url: "https://images.unsplash.com/photo-1672936601243-ce54d601fd60?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXRlcm5pdHklMjBwaG90b2dyYXBoeSUyMGNvdXBsZSUyMHByZWduYW50fGVufDF8fHx8MTc3MzQwOTMwNXww&ixlib=rb-4.1.0&q=80&w=1080", category: "Portrait" },
    { url: "https://images.unsplash.com/photo-1588420635201-3a9e2a2a0a07?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aW50YWdlJTIwY2FtZXJhJTIwcGhvdG9ncmFwaHl8ZW58MXx8fHwxNzczMzMyMzY0fDA&ixlib=rb-4.1.0&q=80&w=1080", category: "Studio" },
  ];

  const categories: Category[] = ["All", "Wedding", "Pre-Wedding", "Events", "Portrait", "Studio"];

  const filteredImages = selectedCategory === "All" 
    ? portfolioImages 
    : portfolioImages.filter(img => img.category === selectedCategory);

  const handleImageClick = (index: number) => {
    setCurrentImageIndex(index);
    setLightboxOpen(true);
  };

  const handleNext = () => {
    setCurrentImageIndex((prev) => (prev + 1) % filteredImages.length);
  };

  const handlePrev = () => {
    setCurrentImageIndex((prev) => (prev - 1 + filteredImages.length) % filteredImages.length);
  };

  return (
    <div className="min-h-screen pt-32 pb-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <ScrollReveal>
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-6xl font-['Playfair_Display'] font-bold text-white mb-4">
              Our <span className="text-[#1E90FF]">Portfolio</span>
            </h1>
            <p className="text-xl text-gray-400 font-['Inter']">
              Explore our collection of stunning photography
            </p>
          </div>
        </ScrollReveal>

        {/* Category Filter */}
        <ScrollReveal delay={0.2}>
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <motion.button
                key={category}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-full font-['Inter'] transition-all ${
                  selectedCategory === category
                    ? "bg-[#1E90FF] text-[#0B0B0B]"
                    : "bg-[#1a1a1a] text-white hover:bg-[#2a2a2a] border border-[#1E90FF]/20"
                }`}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </ScrollReveal>

        {/* Gallery */}
        <motion.div
          key={selectedCategory}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Masonry columnsCount={3} gutter="16px">
            {filteredImages.map((image, index) => (
              <ScrollReveal key={index} delay={index * 0.03}>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="relative overflow-hidden rounded-lg cursor-pointer group"
                  onClick={() => handleImageClick(index)}
                >
                  <ImageWithFallback
                    src={image.url}
                    alt={`${image.category} photography`}
                    className="w-full h-auto transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-center justify-center">
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileHover={{ opacity: 1, scale: 1 }}
                      className="text-white font-['Playfair_Display'] opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <p className="text-lg">{image.category}</p>
                    </motion.div>
                  </div>
                </motion.div>
              </ScrollReveal>
            ))}
          </Masonry>
        </motion.div>

        {/* Lightbox */}
        <Lightbox
          images={filteredImages.map(img => img.url)}
          currentIndex={currentImageIndex}
          isOpen={lightboxOpen}
          onClose={() => setLightboxOpen(false)}
          onNext={handleNext}
          onPrev={handlePrev}
        />
      </div>
    </div>
  );
}
