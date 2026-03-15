import { Link } from "react-router";
import { Instagram, Mail, Phone, MapPin, Facebook, Twitter } from "lucide-react";
import { motion } from "motion/react";

export function Footer() {
  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "Portfolio", path: "/portfolio" },
    { name: "Services", path: "/services" },
    { name: "About", path: "/about" },
    { name: "Reviews", path: "/reviews" },
    { name: "Booking", path: "/booking" },
    { name: "Contact", path: "/contact" },
    { name: "Admin", path: "/admin" },
  ];

  const services = [
    "Wedding Photography",
    "Pre-Wedding Shoots",
    "Event Photography",
    "Portrait Photography",
    "Studio Photography",
    "Photo Editing",
  ];

  return (
    <footer className="bg-gradient-to-b from-[#0A0E1A] to-[#0F0A1F] border-t border-[#00D4FF]/20 pt-16 pb-8 relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(0,212,255,0.1),transparent_50%)] pointer-events-none"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-['Playfair_Display'] font-bold mb-4">
              <span className="text-white">Saikiran</span>
              <span className="gradient-text"> Digitals</span>
            </h3>
            <p className="text-gray-400 font-['Inter'] mb-6">
              Capturing moments that last forever. Professional photography studio specializing in weddings, events, and portraits.
            </p>
            <div className="flex space-x-4">
              <motion.a
                whileHover={{ scale: 1.1, y: -2 }}
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-[#00D4FF] transition-colors p-2 rounded-lg hover:bg-[#00D4FF]/10"
              >
                <Instagram size={24} />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1, y: -2 }}
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-[#8B5CF6] transition-colors p-2 rounded-lg hover:bg-[#8B5CF6]/10"
              >
                <Facebook size={24} />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1, y: -2 }}
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-[#E879F9] transition-colors p-2 rounded-lg hover:bg-[#E879F9]/10"
              >
                <Twitter size={24} />
              </motion.a>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="text-white font-['Playfair_Display'] mb-4 text-lg">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-[#00D4FF] transition-colors font-['Inter'] inline-block hover:translate-x-1"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="text-white font-['Playfair_Display'] mb-4 text-lg">Services</h4>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service} className="text-gray-400 font-['Inter']">
                  {service}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <h4 className="text-white font-['Playfair_Display'] mb-4 text-lg">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3 text-gray-400 font-['Inter']">
                <MapPin size={20} className="text-[#00D4FF] mt-1 flex-shrink-0" />
                <span>Guttamallarm , Manuguru , 507117</span>
              </li>
              <li className="flex items-center space-x-3 text-gray-400 font-['Inter']">
                <Phone size={20} className="text-[#8B5CF6] flex-shrink-0" />
                <a href="tel:+919876543210" className="hover:text-[#00D4FF] transition-colors">
                  +91 9440322781
                </a>
              </li>
              <li className="flex items-center space-x-3 text-gray-400 font-['Inter']">
                <Mail size={20} className="text-[#E879F9] flex-shrink-0" />
                <a href="mailto:pusulurisrinu94@gmail.com" className="hover:text-[#00D4FF] transition-colors">
                  pusulurisrinu94@gmail.com
                </a>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[#00D4FF]/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 font-['Inter']">
              © 2026 Saikiran Digitals. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <a href="#" className="text-gray-400 hover:text-[#00D4FF] transition-colors font-['Inter']">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-[#00D4FF] transition-colors font-['Inter']">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}