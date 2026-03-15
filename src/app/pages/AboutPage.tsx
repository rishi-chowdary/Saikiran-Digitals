  import { motion } from "motion/react";
  import { Award, Camera, Heart, Users, Clock, Star } from "lucide-react";
  import { ScrollReveal } from "../components/ScrollReveal";
  import { ImageWithFallback } from "../components/figma/ImageWithFallback";
  import srinuImage from "../../assets/images/Pusuluri Srinu.jpeg";

  export function AboutPage() {
    const stats = [
      { icon: Camera, value: "20+", label: "Years Experience" },
      { icon: Heart, value: "500+", label: "Weddings Captured" },
      { icon: Users, value: "2000+", label: "Happy Clients" },
      { icon: Award, value: "50+", label: "Awards Won" },
    ];

    const values = [
      {
        title: "Artistic Excellence",
        description: "We blend technical expertise with artistic vision to create timeless photographs that tell compelling stories.",
        icon: Camera,
      },
      {
        title: "Client-Centered",
        description: "Your vision and satisfaction are our top priorities. We work closely with you to bring your dreams to life.",
        icon: Heart,
      },
      {
        title: "Professional Service",
        description: "From consultation to delivery, we maintain the highest standards of professionalism and quality.",
        icon: Star,
      },
      {
        title: "Timely Delivery",
        description: "We understand the anticipation. Our streamlined process ensures quick turnaround without compromising quality.",
        icon: Clock,
      },
    ];

    const team = [
      {
        name: "Pusuluri Srinu",
        role: "Founder & Lead Photographer",
        image: srinuImage,
        description: "With over a two decades of experience in wedding and portrait photography, Pusuluri Srinu has an eye for capturing authentic emotions and timeless moments.",
      },
      {
        name: "Pusuluri Saritha",
        role: "Album Designer ",
        image: srinuImage,
        description: "Pusuluri Saritha brings a fresh perspective and creative flair to our team, specializing in capturing the beauty of everyday moments.",
      }
    ];

    return (
      <div className="min-h-screen pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <ScrollReveal>
            <div className="text-center mb-16">
              <h1 className="text-5xl md:text-6xl font-['Playfair_Display'] font-bold text-white mb-4">
                About <span className="text-[#1E90FF]">Us</span>
              </h1>
              <p className="text-xl text-gray-400 font-['Inter'] max-w-3xl mx-auto">
                Passionate about capturing life's most precious moments
              </p>
            </div>
          </ScrollReveal>

          {/* Story Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
            <ScrollReveal>
              <div className="space-y-6">
                <h2 className="text-4xl font-['Playfair_Display'] font-bold text-white">
                  Our <span className="text-[#1E90FF]">Story</span>
                </h2>
                <p className="text-gray-400 font-['Inter'] leading-relaxed">
                  Saikiran Digitals was founded in 2000 with a simple yet powerful vision: to transform fleeting moments 
                  into timeless treasures. What started as a passion for photography has evolved into a premier studio 
                  known for excellence in wedding, event, and portrait photography.
                </p>
                <p className="text-gray-400 font-['Inter'] leading-relaxed">
                  Over the years, we've had the privilege of documenting thousands of love stories, celebrations, and 
                  milestones. Each project is approached with fresh creativity, meticulous attention to detail, and a 
                  deep commitment to exceeding our clients' expectations.
                </p>
                <p className="text-gray-400 font-['Inter'] leading-relaxed">
                  Our team combines state-of-the-art equipment with years of experience and an artistic eye to deliver 
                  photographs that not only capture moments but evoke the emotions and essence of each occasion.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <div className="grid grid-cols-2 gap-4">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1745848038063-bbb6fc8c8867?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBwaG90b2dyYXBoeSUyMHN0dWRpbyUyMGVxdWlwbWVudHxlbnwxfHx8fDE3NzMzNTIxMTJ8MA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Studio"
                  className="rounded-lg w-full h-64 object-cover"
                />
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1588420635201-3a9e2a2a0a07?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aW50YWdlJTIwY2FtZXJhJTIwcGhvdG9ncmFwaHl8ZW58MXx8fHwxNzczMzMyMzY0fDA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Equipment"
                  className="rounded-lg w-full h-64 object-cover mt-8"
                />
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1764593819705-8cc2cbd1cf84?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB3ZWRkaW5nJTIwcGhvdG9ncmFwaHklMjBicmlkZSUyMGdyb29tfGVufDF8fHx8MTc3MzQwOTI5OHww&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Work"
                  className="rounded-lg w-full h-64 object-cover -mt-8"
                />
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1621797005670-3d6a13dbc566?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb21hbnRpYyUyMHByZS13ZWRkaW5nJTIwY291cGxlJTIwcGhvdG9ncmFwaHl8ZW58MXx8fHwxNzczNDA5Mjk4fDA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Portfolio"
                  className="rounded-lg w-full h-64 object-cover"
                />
              </div>
            </ScrollReveal>
          </div>

          {/* Stats */}
          <ScrollReveal>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20 py-16 border-y border-[#1E90FF]/20">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="text-center"
                  >
                    <Icon className="text-[#1E90FF] mx-auto mb-4" size={40} />
                    <h3 className="text-4xl font-['Playfair_Display'] font-bold text-white mb-2">
                      {stat.value}
                    </h3>
                    <p className="text-gray-400 font-['Inter']">{stat.label}</p>
                  </motion.div>
                );
              })}
            </div>
          </ScrollReveal>

          {/* Philosophy Section */}
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-['Playfair_Display'] font-bold text-white mb-12">
                Our <span className="text-[#1E90FF]">Philosophy</span>
              </h2>
              <div className="max-w-4xl mx-auto">
                <p className="text-xl text-gray-300 font-['Inter'] leading-relaxed italic mb-8">
                  "Photography is the art of frozen time... the ability to store emotion and feelings within a frame."
                </p>
                <p className="text-gray-400 font-['Inter'] leading-relaxed">
                  We believe that great photography goes beyond technical perfection. It's about understanding people, 
                  anticipating moments, and creating an environment where authentic emotions naturally unfold. Every 
                  wedding, every event, every portrait session is unique, and we approach each with fresh eyes and 
                  genuine enthusiasm.
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* Values */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <ScrollReveal key={value.title} delay={index * 0.1}>
                  <motion.div
                    whileHover={{ y: -5 }}
                    className="bg-[#1a1a1a] p-8 rounded-lg border border-[#1E90FF]/20 text-center"
                  >
                    <Icon className="text-[#1E90FF] mx-auto mb-4" size={40} />
                    <h3 className="text-xl font-['Playfair_Display'] font-bold text-white mb-3">
                      {value.title}
                    </h3>
                    <p className="text-gray-400 font-['Inter']">
                      {value.description}
                    </p>
                  </motion.div>
                </ScrollReveal>
              );
            })}
          </div>

          {/* Team Section */}
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-['Playfair_Display'] font-bold text-white mb-4">
                Meet the <span className="text-[#1E90FF]">Team</span>
              </h2>
              <p className="text-gray-400 font-['Inter']">
                Passionate professionals dedicated to your vision
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20 max-w-4xl mx-auto">
            {team.map((member, index) => (
              <ScrollReveal key={member.name} delay={index * 0.1}>
                <motion.div
                  whileHover={{ y: -5 }}
                  className="bg-[#1a1a1a] rounded-lg overflow-hidden border border-[#1E90FF]/20 group h-full flex flex-col"
                >
                  <div className="aspect-[4/5] relative overflow-hidden">
                    <ImageWithFallback
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                  <div className="p-6 text-center flex flex-col flex-grow">
                    <h3 className="text-2xl font-['Playfair_Display'] font-bold text-white mb-2">
                      {member.name}
                    </h3>
                    <p className="text-[#3B82F6] font-['Inter'] mb-4">{member.role}</p>
                    <p className="text-gray-400 font-['Inter'] flex-grow">{member.description}</p>
                  </div>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>

          {/* CTA */}
          <ScrollReveal>
            <div className="text-center bg-gradient-to-br from-[#3B82F6]/10 to-[#3B82F6]/5 rounded-lg p-12 border border-[#3B82F6]/20">
              <h2 className="text-3xl md:text-4xl font-['Playfair_Display'] font-bold text-white mb-4">
                Let's Create Something Beautiful Together
              </h2>
              <p className="text-gray-400 font-['Inter'] mb-8 max-w-2xl mx-auto">
                We'd love to be part of your special moments. Get in touch to discuss how we can bring your vision to life.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>
    );
  }
