import { useState, useEffect } from "react";
import { Link } from "react-router";
import { motion } from "motion/react";
import { Camera, Heart, Users, Award, ChevronRight, Star, Instagram } from "lucide-react";
import { Button } from "../components/ui/button";
import { ScrollReveal } from "../components/ScrollReveal";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import Masonry from "react-responsive-masonry";

export function HomePage() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const heroImages = [
    "https://images.unsplash.com/photo-1764593819705-8cc2cbd1cf84?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB3ZWRkaW5nJTIwcGhvdG9ncmFwaHklMjBicmlkZSUyMGdyb29tfGVufDF8fHx8MTc3MzQwOTI5OHww&ixlib=rb-4.1.0&q=80&w=1080",
    "https://images.unsplash.com/photo-1621797005674-48e0150206da?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwY291cGxlJTIwcm9tYW50aWMlMjBzdW5zZXR8ZW58MXx8fHwxNzczNDA5MzAxfDA&ixlib=rb-4.1.0&q=80&w=1080",
    "https://images.unsplash.com/photo-1771315022927-8a5952394e4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaW5lbWF0aWMlMjB3ZWRkaW5nJTIwY2VyZW1vbnklMjBwaG90b2dyYXBoeXxlbnwxfHx8fDE3NzM0MDkzMDB8MA&ixlib=rb-4.1.0&q=80&w=1080",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [heroImages.length]);

  const categories = [
    {
      title: "Weddings",
      description: "Capturing your special day with timeless elegance",
      icon: Heart,
      image: "https://images.unsplash.com/photo-1764593819705-8cc2cbd1cf84?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB3ZWRkaW5nJTIwcGhvdG9ncmFwaHklMjBicmlkZSUyMGdyb29tfGVufDF8fHx8MTc3MzQwOTI5OHww&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      title: "Pre-Wedding",
      description: "Romantic stories told through our lens",
      icon: Camera,
      image: "https://images.unsplash.com/photo-1621797005670-3d6a13dbc566?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb21hbnRpYyUyMHByZS13ZWRkaW5nJTIwY291cGxlJTIwcGhvdG9ncmFwaHl8ZW58MXx8fHwxNzczNDA5Mjk4fDA&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      title: "Events",
      description: "Professional coverage for all occasions",
      icon: Users,
      image: "https://images.unsplash.com/photo-1767784097243-a3442bee2e9c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwZXZlbnQlMjBwaG90b2dyYXBoeSUyMHBhcnR5fGVufDF8fHx8MTc3MzQwOTI5OXww&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      title: "Portraits",
      description: "Bringing out your unique personality",
      icon: Award,
      image: "https://images.unsplash.com/photo-1767439567636-792a76f6e4b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBwb3J0cmFpdCUyMHBob3RvZ3JhcGh5JTIwc3R1ZGlvfGVufDF8fHx8MTc3MzQwNzMzNnww&ixlib=rb-4.1.0&q=80&w=1080",
    },
  ];

  const portfolioImages = [
    "https://images.unsplash.com/photo-1549872063-e752dd3c88f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWF1dGlmdWwlMjBicmlkZSUyMHdlZGRpbmclMjBkcmVzc3xlbnwxfHx8fDE3NzM0MDkzMDB8MA&ixlib=rb-4.1.0&q=80&w=1080",
    "https://images.unsplash.com/photo-1764593822295-c6cfbf079298?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwY291cGxlJTIwZW5nYWdlbWVudCUyMHBob3RvZ3JhcGh5fGVufDF8fHx8MTc3MzQwOTMwMnww&ixlib=rb-4.1.0&q=80&w=1080",
    "https://images.unsplash.com/photo-1766043371268-7b301070d190?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvdXRkb29yJTIwd2VkZGluZyUyMHBob3RvZ3JhcGh5JTIwbmF0dXJlfGVufDF8fHx8MTc3MzQwOTMwMnww&ixlib=rb-4.1.0&q=80&w=1080",
    "https://images.unsplash.com/photo-1611086699165-3462914132c0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwbW9kZWwlMjBwb3J0cmFpdCUyMHBob3RvZ3JhcGh5fGVufDF8fHx8MTc3MzQwOTMwMnww&ixlib=rb-4.1.0&q=80&w=1080",
    "https://images.unsplash.com/photo-1768777276073-5ce676202c69?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwcmVjZXB0aW9uJTIwY2VsZWJyYXRpb24lMjBwaG90b2dyYXBoeXxlbnwxfHx8fDE3NzM0MDkzMDN8MA&ixlib=rb-4.1.0&q=80&w=1080",
    "https://images.unsplash.com/photo-1665884304530-0788a0d5b7a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwcmluZ3MlMjBkZXRhaWxzJTIwcGhvdG9ncmFwaHl8ZW58MXx8fHwxNzczNDA5MzAzfDA&ixlib=rb-4.1.0&q=80&w=1080",
  ];

  const testimonials = [
    {
      name: "Priya & Rahul",
      event: "Wedding",
      rating: 5,
      text: "Saikiran Digitals exceeded our expectations! The photos were absolutely stunning and captured every precious moment of our special day.",
      image: "https://images.unsplash.com/photo-1764593822295-c6cfbf079298?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwY291cGxlJTIwZW5nYWdlbWVudCUyMHBob3RvZ3JhcGh5fGVufDF8fHx8MTc3MzQwOTMwMnww&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      name: "Anjali & Vikram",
      event: "Pre-Wedding",
      rating: 5,
      text: "The team was incredibly professional and creative. They made us feel comfortable and the results were magical!",
      image: "https://images.unsplash.com/photo-1621797005670-3d6a13dbc566?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb21hbnRpYyUyMHByZS13ZWRkaW5nJTIwY291cGxlJTIwcGhvdG9ncmFwaHl8ZW58MXx8fHwxNzczNDA5Mjk4fDA&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      name: "Sneha & Arjun",
      event: "Wedding",
      rating: 5,
      text: "Best decision we made for our wedding! The attention to detail and artistic vision was remarkable.",
      image: "https://images.unsplash.com/photo-1621797005674-48e0150206da?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwY291cGxlJTIwcm9tYW50aWMlMjBzdW5zZXR8ZW58MXx8fHwxNzczNDA5MzAxfDA&ixlib=rb-4.1.0&q=80&w=1080",
    },
  ];

  const instagramPosts = [
    "https://images.unsplash.com/photo-1743684821666-05b9c5046937?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmFkaXRpb25hbCUyMGluZGlhbiUyMHdlZGRpbmclMjBwaG90b2dyYXBoeXxlbnwxfHx8fDE3NzM0MDkzMDV8MA&ixlib=rb-4.1.0&q=80&w=1080",
    "https://images.unsplash.com/photo-1768467928774-0c369d85659c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3VwbGUlMjBraXNzaW5nJTIwcm9tYW50aWMlMjBwaG90b2dyYXBoeXxlbnwxfHx8fDE3NzM0MDkzMDR8MA&ixlib=rb-4.1.0&q=80&w=1080",
    "https://images.unsplash.com/photo-1689600944138-da3b150d9cb8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBoZWFkc2hvdCUyMHBvcnRyYWl0JTIwYnVzaW5lc3N8ZW58MXx8fHwxNzczMzEzNjgzfDA&ixlib=rb-4.1.0&q=80&w=1080",
    "https://images.unsplash.com/photo-1672936601243-ce54d601fd60?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXRlcm5pdHklMjBwaG90b2dyYXBoeSUyMGNvdXBsZSUyMHByZWduYW50fGVufDF8fHx8MTc3MzQwOTMwNXww&ixlib=rb-4.1.0&q=80&w=1080",
    "https://images.unsplash.com/photo-1588420635201-3a9e2a2a0a07?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aW50YWdlJTIwY2FtZXJhJTIwcGhvdG9ncmFwaHl8ZW58MXx8fHwxNzczMzMyMzY0fDA&ixlib=rb-4.1.0&q=80&w=1080",
    "https://images.unsplash.com/photo-1766043371268-7b301070d190?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvdXRkb29yJTIwd2VkZGluZyUyMHBob3RvZ3JhcGh5JTIwbmF0dXJlfGVufDF8fHx8MTc3MzQwOTMwMnww&ixlib=rb-4.1.0&q=80&w=1080",
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen overflow-hidden">
        {/* Slideshow Background */}
        <div className="absolute inset-0">
          {heroImages.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0 }}
              animate={{ opacity: currentSlide === index ? 1 : 0 }}
              transition={{ duration: 1 }}
              className="absolute inset-0"
            >
              <ImageWithFallback
                src={image}
                alt={`Hero ${index + 1}`}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/50" />
            </motion.div>
          ))}
        </div>

        {/* Hero Content */}
        <div className="relative z-10 h-full flex items-center justify-center text-center px-4">
          <div className="max-w-4xl">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-5xl md:text-7xl font-['Playfair_Display'] font-bold text-white mb-6"
            >
              Capturing Moments That
              <span className="block gradient-text neon-glow">Last Forever</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-xl md:text-2xl text-gray-300 mb-8 font-['Inter']"
            >
              Premium Photography Studio • Weddings • Events • Portraits
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Link to="/portfolio">
                <Button size="lg" className="bg-gradient-to-r from-[#00D4FF] to-[#8B5CF6] text-white hover:shadow-2xl hover:shadow-[#00D4FF]/40 font-['Inter'] px-8 py-6 border-0">
                  View Portfolio
                  <ChevronRight className="ml-2" />
                </Button>
              </Link>
              <Link to="/booking">
                <Button size="lg" variant="outline" className="border-2 border-[#00D4FF] text-white hover:bg-gradient-to-r hover:from-[#00D4FF]/20 hover:to-[#8B5CF6]/20 hover:border-[#8B5CF6] font-['Inter'] px-8 py-6">
                  Book a Shoot
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-6 h-10 border-2 border-[#00D4FF] rounded-full flex items-start justify-center p-2 pulse-glow"
          >
            <motion.div className="w-1 h-2 bg-[#00D4FF] rounded-full" />
          </motion.div>
        </motion.div>
      </section>

      {/* Studio Introduction */}
      <section className="py-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0E1A] to-[#0F0A1F]"></div>
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <ScrollReveal>
            <h2 className="text-4xl md:text-5xl font-['Playfair_Display'] font-bold text-white mb-6">
              Welcome to <span className="gradient-text">Saikiran Digitals</span>
            </h2>
            <p className="text-lg text-gray-400 max-w-3xl mx-auto font-['Inter'] leading-relaxed">
              We are a premier photography studio dedicated to capturing the essence of your most precious moments. 
              With over a decade of experience, our team combines artistic vision with technical excellence to create 
              stunning visual narratives that you'll cherish forever.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Photography Categories */}
      <section className="py-20 px-4 bg-[#0F0F0F]">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-['Playfair_Display'] font-bold text-white mb-4">
                Our <span className="text-[#1E90FF]">Services</span>
              </h2>
              <p className="text-gray-400 font-['Inter']">
                Specializing in capturing life's most important moments
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category, index) => {
              const Icon = category.icon;
              return (
                <ScrollReveal key={category.title} delay={index * 0.1}>
                  <motion.div
                    whileHover={{ y: -10 }}
                    className="group relative overflow-hidden rounded-lg cursor-pointer"
                  >
                    <div className="aspect-[3/4] relative">
                      <ImageWithFallback
                        src={category.image}
                        alt={category.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                      <Icon className="text-[#3B82F6] mb-3" size={32} />
                      <h3 className="text-2xl font-['Playfair_Display'] font-bold mb-2">
                        {category.title}
                      </h3>
                      <p className="text-gray-300 font-['Inter']">
                        {category.description}
                      </p>
                    </div>
                  </motion.div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Portfolio Preview */}
      <section className="py-20 px-4 bg-[#0B0B0B]">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-['Playfair_Display'] font-bold text-white mb-4">
                Featured <span className="text-[#3B82F6]">Work</span>
              </h2>
              <p className="text-gray-400 font-['Inter']">
                A glimpse into our recent photography projects
              </p>
            </div>
          </ScrollReveal>

          <Masonry columnsCount={3} gutter="16px">
            {portfolioImages.map((image, index) => (
              <ScrollReveal key={index} delay={index * 0.05}>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="relative overflow-hidden rounded-lg cursor-pointer group"
                >
                  <ImageWithFallback
                    src={image}
                    alt={`Portfolio ${index + 1}`}
                    className="w-full h-auto transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300" />
                </motion.div>
              </ScrollReveal>
            ))}
          </Masonry>

          <ScrollReveal delay={0.3}>
            <div className="text-center mt-12">
              <Link to="/portfolio">
                <Button size="lg" className="bg-[#3B82F6] text-[#0B0B0B] hover:bg-[#3B82F6]/90 font-['Inter']">
                  View Full Portfolio
                  <ChevronRight className="ml-2" />
                </Button>
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 bg-[#0F0F0F]">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-['Playfair_Display'] font-bold text-white mb-4">
                Client <span className="text-[#3B82F6]">Stories</span>
              </h2>
              <p className="text-gray-400 font-['Inter']">
                What our clients say about us
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <ScrollReveal key={index} delay={index * 0.1}>
                <motion.div
                  whileHover={{ y: -5 }}
                  className="bg-[#1a1a1a] p-8 rounded-lg border border-[#3B82F6]/20"
                >
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="text-[#3B82F6] fill-[#3B82F6]" size={20} />
                    ))}
                  </div>
                  <p className="text-gray-300 font-['Inter'] mb-6 italic">
                    "{testimonial.text}"
                  </p>
                  <div className="flex items-center">
                    <div className="w-12 h-12 rounded-full overflow-hidden mr-4">
                      <ImageWithFallback
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <h4 className="text-white font-['Playfair_Display'] font-semibold">
                        {testimonial.name}
                      </h4>
                      <p className="text-[#3B82F6] font-['Inter']">{testimonial.event}</p>
                    </div>
                  </div>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram Feed */}
      <section className="py-20 px-4 bg-[#0B0B0B]">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <div className="text-center mb-16">
              <div className="flex items-center justify-center mb-4">
                <Instagram className="text-[#3B82F6] mr-2" size={32} />
                <h2 className="text-4xl md:text-5xl font-['Playfair_Display'] font-bold text-white">
                  Follow Our <span className="text-[#3B82F6]">Journey</span>
                </h2>
              </div>
              <p className="text-gray-400 font-['Inter']">
                @saikirandigitals on Instagram
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {instagramPosts.map((image, index) => (
              <ScrollReveal key={index} delay={index * 0.05}>
                <motion.a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  className="aspect-square block overflow-hidden rounded-lg"
                >
                  <ImageWithFallback
                    src={image}
                    alt={`Instagram ${index + 1}`}
                    className="w-full h-full object-cover hover:opacity-80 transition-opacity"
                  />
                </motion.a>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-blue-600 to-blue-900">
        <div className="max-w-4xl mx-auto text-center">
          <ScrollReveal>
            <h2 className="text-4xl md:text-5xl font-['Playfair_Display'] font-bold text-[#0B0B0B] mb-6">
              Ready to Capture Your Story?
            </h2>
            <p className="text-xl text-[#0B0B0B]/80 mb-8 font-['Inter']">
              Book your photography session today and create memories that last forever
            </p>
            <Link to="/booking">
              <Button size="lg" className="bg-[#0B0B0B] text-white hover:bg-[#0B0B0B]/90 font-['Inter'] px-12 py-6">
                Book Your Shoot Today
                <ChevronRight className="ml-2" />
              </Button>
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}