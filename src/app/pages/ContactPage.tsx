import { motion } from "motion/react";
import { MapPin, Phone, Mail, Instagram, Facebook, Twitter, MessageCircle, Clock } from "lucide-react";
import { Button } from "../components/ui/button";
import { ScrollReveal } from "../components/ScrollReveal";

export function ContactPage() {
  const contactMethods = [
    {
      icon: Phone,
      title: "Phone",
      info: "+91 9440322781",
      link: "tel:+919440322781",
      color: "#1E90FF",
    },
    {
      icon: Mail,
      title: "Email",
      info: "pusulurisrinu94@gmail.com",
      link: "mailto:pusulurisrinu94@gmail.com",
      color: "#1E90FF",
    },
    {
      icon: MessageCircle,
      title: "WhatsApp",
      info: "Chat with us",
      link: "https://wa.me/919440322781",
      color: "#25D366",
    },
    {
      icon: Instagram,
      title: "Instagram",
      info: "@saikirandigitals",
      link: "https://instagram.com/saikirandigitals",
      color: "#E1306C",
    },
  ];

  const socialLinks = [
    { icon: Instagram, link: "https://instagram.com", color: "#E1306C" },
    { icon: Facebook, link: "https://facebook.com", color: "#1877F2" },
    { icon: Twitter, link: "https://twitter.com", color: "#1DA1F2" },
  ];

  return (
    <div className="min-h-screen pt-32 pb-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <ScrollReveal>
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-['Playfair_Display'] font-bold text-white mb-4">
              Get in <span className="text-[#1E90FF]">Touch</span>
            </h1>
            <p className="text-xl text-gray-400 font-['Inter'] max-w-3xl mx-auto">
              We'd love to hear from you. Reach out to discuss your photography needs.
            </p>
          </div>
        </ScrollReveal>

        {/* Contact Methods */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {contactMethods.map((method, index) => {
            const Icon = method.icon;
            return (
              <ScrollReveal key={method.title} delay={index * 0.1}>
                <motion.a
                  href={method.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -5 }}
                  className="bg-[#1a1a1a] rounded-lg p-6 border border-[#3B82F6]/20 text-center group cursor-pointer block"
                >
                  <div
                    className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center transition-colors"
                    style={{ backgroundColor: `${method.color}20` }}
                  >
                    <Icon size={32} style={{ color: method.color }} />
                  </div>
                  <h3 className="text-xl font-['Playfair_Display'] font-bold text-white mb-2">
                    {method.title}
                  </h3>
                  <p className="text-gray-400 font-['Inter'] group-hover:text-[#3B82F6] transition-colors">
                    {method.info}
                  </p>
                </motion.a>
              </ScrollReveal>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Map & Address */}
          <ScrollReveal>
            <div className="space-y-6">
              {/* Google Map Placeholder */}
              <div className="aspect-video rounded-lg overflow-hidden border border-[#3B82F6]/20">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d306.4612243280734!2d80.82706795864101!3d17.924463799599405!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e1!3m2!1sen!2sin!4v1773482851524!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Studio Location"
                />
              </div>

              {/* Address Card */}
              <motion.div
                whileHover={{ y: -5 }}
                className="bg-[#1a1a1a] rounded-lg p-8 border border-[#3B82F6]/20"
              >
                <div className="flex items-start space-x-4">
                  <div className="bg-[#3B82F6]/20 p-3 rounded-full">
                    <MapPin className="text-[#3B82F6]" size={32} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-['Playfair_Display'] font-bold text-white mb-2">
                      Visit Our Studio
                    </h3>
                    <p className="text-gray-400 font-['Inter'] mb-4">
                      2-1-484/5/3,above adms showroom<br />
                      Guttamallaram , Manuguru<br />
                      Manuguru, 507117,<br />
                      India
                    </p>
                    <Button
                      onClick={() => window.open("https://maps.app.goo.gl/gVtyn3VcaecfA9Tc7", "_blank")}
                      className="bg-[#3B82F6] text-[#0B0B0B] hover:bg-[#3B82F6]/90 font-['Inter']"
                    >
                      Get Directions
                    </Button>
                  </div>
                </div>
              </motion.div>
            </div>
          </ScrollReveal>

          {/* Contact Info & Hours */}
          <ScrollReveal delay={0.2}>
            <div className="space-y-6">
              {/* Business Hours */}
              <motion.div
                whileHover={{ y: -5 }}
                className="bg-[#1a1a1a] rounded-lg p-8 border border-[#3B82F6]/20"
              >
                <div className="flex items-start space-x-4 mb-6">
                  <div className="bg-[#3B82F6]/20 p-3 rounded-full">
                    <Clock className="text-[#3B82F6]" size={32} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-['Playfair_Display'] font-bold text-white mb-2">
                      Business Hours
                    </h3>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between items-center pb-3 border-b border-[#3B82F6]/10">
                    <span className="text-gray-400 font-['Inter']">Monday - Friday</span>
                    <span className="text-white font-['Inter']">9:00 AM - 7:00 PM</span>
                  </div>
                  <div className="flex justify-between items-center pb-3 border-b border-[#3B82F6]/10">
                    <span className="text-gray-400 font-['Inter']">Saturday</span>
                    <span className="text-white font-['Inter']">10:00 AM - 6:00 PM</span>
                  </div>
                  <div className="flex justify-between items-center pb-3 border-b border-[#3B82F6]/10">
                    <span className="text-gray-400 font-['Inter']">Sunday</span>
                    <span className="text-white font-['Inter']">By Appointment</span>
                  </div>
                  <p className="text-gray-400 font-['Inter'] text-sm mt-4">
                    * We're available on call 24/7 for urgent bookings and inquiries
                  </p>
                </div>
              </motion.div>

              {/* Social Media */}
              <motion.div
                whileHover={{ y: -5 }}
                className="bg-gradient-to-br from-[#3B82F6]/10 to-[#3B82F6]/5 rounded-lg p-8 border border-[#3B82F6]/20"
              >
                <h3 className="text-2xl font-['Playfair_Display'] font-bold text-white mb-4">
                  Follow Us
                </h3>
                <p className="text-gray-400 font-['Inter'] mb-6">
                  Stay updated with our latest work and behind-the-scenes content
                </p>
                <div className="flex space-x-4">
                  {socialLinks.map((social, index) => {
                    const Icon = social.icon;
                    return (
                      <motion.a
                        key={index}
                        href={social.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        className="w-12 h-12 rounded-full bg-[#1a1a1a] flex items-center justify-center border border-[#3B82F6]/20 hover:border-[#3B82F6] transition-colors"
                      >
                        <Icon size={24} style={{ color: social.color }} />
                      </motion.a>
                    );
                  })}
                </div>
              </motion.div>

              {/* Quick Links */}
              <motion.div
                whileHover={{ y: -5 }}
                className="bg-[#1a1a1a] rounded-lg p-8 border border-[#3B82F6]/20"
              >
                <h3 className="text-2xl font-['Playfair_Display'] font-bold text-white mb-4">
                  Quick Contact
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Phone className="text-[#3B82F6]" size={20} />
                    <a
                      href="tel:+919876543210"
                      className="text-gray-400 hover:text-[#3B82F6] transition-colors font-['Inter']"
                    >
                      +91 98765 43210
                    </a>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Mail className="text-[#3B82F6]" size={20} />
                    <a
                      href="mailto:pusulurisrinu94@gmail.com"
                      className="text-gray-400 hover:text-[#3B82F6] transition-colors font-['Inter']"
                    >
                      pusulurisrinu94@gmail.com
                    </a>
                  </div>
                  <div className="flex items-center space-x-3">
                    <MessageCircle className="text-[#25D366]" size={20} />
                    <a
                      href="https://wa.me/919440322781"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-[#25D366] transition-colors font-['Inter']"
                    >
                      WhatsApp Chat
                    </a>
                  </div>
                </div>
              </motion.div>
            </div>
          </ScrollReveal>
        </div>

        {/* FAQ Section */}
        <ScrollReveal delay={0.3}>
          <div className="mt-20">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-['Playfair_Display'] font-bold text-white mb-4">
                Have Questions?
              </h2>
              <p className="text-gray-400 font-['Inter']">
                We're here to help. Contact us anytime!
              </p>
            </div>

            <div className="bg-gradient-to-br from-[#3B82F6] to-[#1E90FF] rounded-lg p-12 text-center">
              <h3 className="text-3xl font-['Playfair_Display'] font-bold text-[#0B0B0B] mb-4">
                Ready to Book Your Session?
              </h3>
              <p className="text-[#0B0B0B]/80 font-['Inter'] mb-8 max-w-2xl mx-auto">
                Get in touch today to discuss your photography needs and receive a custom quote
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  size="lg"
                  onClick={() => window.location.href = "/booking"}
                  className="bg-[#0B0B0B] text-white hover:bg-[#0B0B0B]/90 font-['Inter']"
                >
                  Book Now
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => window.open("https://wa.me/919440322781", "_blank")}
                  className="bg-[#0B0B0B] text-white hover:bg-[#0B0B0B]/90 font-['Inter']"
                >
                  <MessageCircle className="mr-2" />
                  WhatsApp Us
                </Button>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
