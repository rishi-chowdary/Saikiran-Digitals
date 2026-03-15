import { Link } from "react-router";
import { motion } from "motion/react";
import { Camera, Heart, Users, User, Sparkles, Edit, BookOpen, Printer, ChevronRight } from "lucide-react";
import { Button } from "../components/ui/button";
import { ScrollReveal } from "../components/ScrollReveal";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function ServicesPage() {
  const services = [
    {
      title: "Wedding Photography",
      description: "Complete coverage of your special day from start to finish. We capture every precious moment, emotion, and detail with cinematic elegance.",
      icon: Heart,
      features: ["Full day coverage", "Multiple photographers", "Candid + traditional shots", "Same-day slideshow"],
      image: "https://images.unsplash.com/photo-1764593819705-8cc2cbd1cf84?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB3ZWRkaW5nJTIwcGhvdG9ncmFwaHklMjBicmlkZSUyMGdyb29tfGVufDF8fHx8MTc3MzQwOTI5OHww&ixlib=rb-4.1.0&q=80&w=1080",
      pricing: "Starting from ₹75,000",
    },
    {
      title: "Pre-Wedding Shoots",
      description: "Romantic and creative pre-wedding photography sessions at stunning locations. Tell your love story through beautiful imagery.",
      icon: Camera,
      features: ["Outdoor/indoor locations", "Multiple outfit changes", "Props & styling assistance", "200+ edited photos"],
      image: "https://images.unsplash.com/photo-1621797005670-3d6a13dbc566?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb21hbnRpYyUyMHByZS13ZWRkaW5nJTIwY291cGxlJTIwcGhvdG9ncmFwaHl8ZW58MXx8fHwxNzczNDA5Mjk4fDA&ixlib=rb-4.1.0&q=80&w=1080",
      pricing: "Starting from ₹35,000",
    },
    {
      title: "Event Photography",
      description: "Professional photography for corporate events, parties, and celebrations. Comprehensive coverage with quick turnaround.",
      icon: Users,
      features: ["Corporate events", "Birthday parties", "Anniversaries", "Social gatherings"],
      image: "https://images.unsplash.com/photo-1767784097243-a3442bee2e9c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwZXZlbnQlMjBwaG90b2dyYXBoeSUyMHBhcnR5fGVufDF8fHx8MTc3MzQwOTI5OXww&ixlib=rb-4.1.0&q=80&w=1080",
      pricing: "Starting from ₹15,000",
    },
    {
      title: "Portrait Photography",
      description: "Stunning portraits that capture your unique personality and style. Perfect for professionals, families, and individuals.",
      icon: User,
      features: ["Individual portraits", "Family portraits", "Professional headshots", "Maternity shoots"],
      image: "https://images.unsplash.com/photo-1767439567636-792a76f6e4b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBwb3J0cmFpdCUyMHBob3RvZ3JhcGh5JTIwc3R1ZGlvfGVufDF8fHx8MTc3MzQwNzMzNnww&ixlib=rb-4.1.0&q=80&w=1080",
      pricing: "Starting from ₹8,000",
    },
    {
      title: "Studio Photography",
      description: "State-of-the-art studio sessions with professional lighting and backdrops for flawless results.",
      icon: Sparkles,
      features: ["Professional lighting", "Multiple backdrops", "Wardrobe changes", "Makeup artist available"],
      image: "https://images.unsplash.com/photo-1745848038063-bbb6fc8c8867?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBwaG90b2dyYXBoeSUyMHN0dWRpbyUyMGVxdWlwbWVudHxlbnwxfHx8fDE3NzMzNTIxMTJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      pricing: "Starting from ₹5,000",
    },
    {
      title: "Photo Editing",
      description: "Professional photo editing and retouching services to make your images truly spectacular.",
      icon: Edit,
      features: ["Color correction", "Retouching", "Background removal", "Creative editing"],
      image: "https://images.unsplash.com/photo-1611086699165-3462914132c0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwbW9kZWwlMjBwb3J0cmFpdCUyMHBob3RvZ3JhcGh5fGVufDF8fHx8MTc3MzQwOTMwMnww&ixlib=rb-4.1.0&q=80&w=1080",
      pricing: "Starting from ₹50/photo",
    },
    {
      title: "Album Design",
      description: "Beautifully crafted photo albums that tell your story. Premium materials and custom layouts.",
      icon: BookOpen,
      features: ["Custom design", "Premium materials", "Multiple sizes", "Fast delivery"],
      image: "https://images.unsplash.com/photo-1665884304530-0788a0d5b7a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwcmluZ3MlMjBkZXRhaWxzJTIwcGhvdG9ncmFwaHl8ZW58MXx8fHwxNzczNDA5MzAzfDA&ixlib=rb-4.1.0&q=80&w=1080",
      pricing: "Starting from ₹12,000",
    },
    {
      title: "Digital Photo Printing",
      description: "High-quality photo printing services for all sizes. Fast turnaround with premium quality.",
      icon: Printer,
      features: ["Multiple sizes", "Canvas prints", "Frame options", "Same-day delivery"],
      image: "https://images.unsplash.com/photo-1588420635201-3a9e2a2a0a07?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aW50YWdlJTIwY2FtZXJhJTIwcGhvdG9ncmFwaHl8ZW58MXx8fHwxNzczMzMyMzY0fDA&ixlib=rb-4.1.0&q=80&w=1080",
      pricing: "Starting from ₹500",
    },
  ];

  return (
    <div className="min-h-screen pt-32 pb-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <ScrollReveal>
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-['Playfair_Display'] font-bold text-white mb-4">
              Our <span className="text-[#1E90FF]">Services</span>
            </h1>
            <p className="text-xl text-gray-400 font-['Inter'] max-w-3xl mx-auto">
              Professional photography services tailored to capture your most precious moments with elegance and artistry
            </p>
          </div>
        </ScrollReveal>

        {/* Services Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <ScrollReveal key={service.title} delay={index * 0.1}>
                <motion.div
                  whileHover={{ y: -5 }}
                  className="bg-[#1a1a1a] rounded-lg overflow-hidden border border-[#1E90FF]/20 group"
                >
                  {/* Service Image */}
                  <div className="aspect-video relative overflow-hidden">
                    <ImageWithFallback
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a] via-transparent to-transparent" />
                    <div className="absolute top-4 right-4 bg-[#1E90FF] p-3 rounded-full">
                      <Icon className="text-[#0B0B0B]" size={24} />
                    </div>
                  </div>

                  {/* Service Content */}
                  <div className="p-8">
                    <h3 className="text-2xl font-['Playfair_Display'] font-bold text-white mb-3">
                      {service.title}
                    </h3>
                    <p className="text-gray-400 font-['Inter'] mb-4">
                      {service.description}
                    </p>

                    {/* Features */}
                    <ul className="space-y-2 mb-6">
                      {service.features.map((feature) => (
                        <li key={feature} className="flex items-center text-gray-300 font-['Inter']">
                          <ChevronRight className="text-[#1E90FF] mr-2 flex-shrink-0" size={16} />
                          {feature}
                        </li>
                      ))}
                    </ul>

                    {/* Pricing & CTA */}
                    <div className="flex items-center justify-between pt-6 border-t border-[#1E90FF]/20">
                      <div>
                        <p className="text-[#1E90FF] font-['Playfair_Display']">{service.pricing}</p>
                      </div>
                      <Link to="/booking">
                        <Button className="bg-[#1E90FF] text-[#0B0B0B] hover:bg-[#1E90FF]/90 font-['Inter']">
                          Book Now
                        </Button>
                      </Link>
                    </div>
                  </div>
                </motion.div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* CTA Section */}
        <ScrollReveal delay={0.3}>
          <div className="mt-20 text-center bg-gradient-to-br from-[#1E90FF]/10 to-[#1E90FF]/5 rounded-lg p-12 border border-[#1E90FF]/20">
            <h2 className="text-3xl md:text-4xl font-['Playfair_Display'] font-bold text-white mb-4">
              Custom Packages Available
            </h2>
            <p className="text-gray-400 font-['Inter'] mb-8 max-w-2xl mx-auto">
              Need a combination of services? We offer customized packages tailored to your specific needs and budget.
            </p>
            <Link to="/contact">
              <Button size="lg" className="bg-[#1E90FF] text-[#0B0B0B] hover:bg-[#1E90FF]/90 font-['Inter']">
                Contact Us for Custom Quote
                <ChevronRight className="ml-2" />
              </Button>
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
