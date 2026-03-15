import { useState } from "react";
import { motion } from "motion/react";
import { Calendar, MapPin, Mail, Phone, User, MessageSquare, CheckCircle, MessageCircle } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Label } from "../components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { ScrollReveal } from "../components/ScrollReveal";
import { toast } from "sonner";
import { projectId, publicAnonKey } from "/utils/supabase/info";

export function BookingPage() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    eventType: "",
    eventDate: "",
    location: "",
    message: "",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Submit to server
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-4f64ae15/bookings`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${publicAnonKey}`,
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to submit booking");
      }

      toast.success("Booking request received! We'll contact you shortly.");
      setIsSubmitted(true);

      // Reset form after 3 seconds
      setTimeout(() => {
        setFormData({
          name: "",
          phone: "",
          email: "",
          eventType: "",
          eventDate: "",
          location: "",
          message: "",
        });
        setIsSubmitted(false);
      }, 3000);
    } catch (error) {
      console.error("Error submitting booking:", error);
      toast.error("Failed to submit booking. Please try again or contact us directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleWhatsAppBooking = () => {
    const message = encodeURIComponent(
      `Hi Saikiran Digitals! I'd like to book a photography session.\n\nName: ${formData.name || "Not provided"}\nEvent: ${formData.eventType || "Not specified"}\nDate: ${formData.eventDate || "Not specified"}\nLocation: ${formData.location || "Not specified"}`
    );
    window.open(`https://wa.me/919876543210?text=${message}`, "_blank");
  };

  const eventTypes = [
    "Wedding Photography",
    "Pre-Wedding Shoot",
    "Event Photography",
    "Portrait Photography",
    "Studio Photography",
    "Photo Editing",
    "Album Design",
    "Other",
  ];

  return (
    <div className="min-h-screen pt-32 pb-20 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <ScrollReveal>
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-['Playfair_Display'] font-bold text-white mb-4">
              Book Your <span className="text-[#1E90FF]">Session</span>
            </h1>
            <p className="text-xl text-gray-400 font-['Inter'] max-w-3xl mx-auto">
              Let's capture your special moments together. Fill out the form below or contact us directly.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Booking Form */}
          <ScrollReveal className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-[#1a1a1a] rounded-lg p-8 border border-[#3B82F6]/20"
            >
              <h2 className="text-3xl font-['Playfair_Display'] font-bold text-white mb-6">
                Booking Form
              </h2>

              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <CheckCircle className="text-[#3B82F6] mx-auto mb-4" size={64} />
                  <h3 className="text-2xl font-['Playfair_Display'] text-white mb-2">
                    Thank You!
                  </h3>
                  <p className="text-gray-400 font-['Inter']">
                    Your booking request has been received. We'll contact you shortly.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name */}
                  <div>
                    <Label htmlFor="name" className="text-white font-['Inter']">
                      Full Name *
                    </Label>
                    <div className="relative mt-2">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                      <Input
                        id="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="pl-12 bg-[#0B0B0B] border-[#3B82F6]/20 text-white font-['Inter']"
                        placeholder="Enter your full name"
                      />
                    </div>
                  </div>

                  {/* Phone & Email */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="phone" className="text-white font-['Inter']">
                        Phone Number *
                      </Label>
                      <div className="relative mt-2">
                        <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                        <Input
                          id="phone"
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="pl-12 bg-[#0B0B0B] border-[#3B82F6]/20 text-white font-['Inter']"
                          placeholder="+91 98765 43210"
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="email" className="text-white font-['Inter']">
                        Email Address *
                      </Label>
                      <div className="relative mt-2">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                        <Input
                          id="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="pl-12 bg-[#0B0B0B] border-[#3B82F6]/20 text-white font-['Inter']"
                          placeholder="your@email.com"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Event Type */}
                  <div>
                    <Label htmlFor="eventType" className="text-white font-['Inter']">
                      Event Type *
                    </Label>
                    <Select
                      value={formData.eventType}
                      onValueChange={(value) => setFormData({ ...formData, eventType: value })}
                      required
                    >
                      <SelectTrigger className="mt-2 bg-[#0B0B0B] border-[#3B82F6]/20 text-white font-['Inter']">
                        <SelectValue placeholder="Select event type" />
                      </SelectTrigger>
                      <SelectContent>
                        {eventTypes.map((type) => (
                          <SelectItem key={type} value={type}>
                            {type}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Event Date & Location */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="eventDate" className="text-white font-['Inter']">
                        Event Date *
                      </Label>
                      <div className="relative mt-2">
                        <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                        <Input
                          id="eventDate"
                          type="date"
                          required
                          value={formData.eventDate}
                          onChange={(e) => setFormData({ ...formData, eventDate: e.target.value })}
                          className="pl-12 bg-[#0B0B0B] border-[#3B82F6]/20 text-white font-['Inter']"
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="location" className="text-white font-['Inter']">
                        Location *
                      </Label>
                      <div className="relative mt-2">
                        <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                        <Input
                          id="location"
                          type="text"
                          required
                          value={formData.location}
                          onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                          className="pl-12 bg-[#0B0B0B] border-[#3B82F6]/20 text-white font-['Inter']"
                          placeholder="City or Venue"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <Label htmlFor="message" className="text-white font-['Inter']">
                      Additional Details
                    </Label>
                    <div className="relative mt-2">
                      <MessageSquare className="absolute left-3 top-3 text-gray-400" size={20} />
                      <Textarea
                        id="message"
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="pl-12 bg-[#0B0B0B] border-[#3B82F6]/20 text-white font-['Inter'] min-h-32"
                        placeholder="Tell us more about your requirements..."
                      />
                    </div>
                  </div>

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    size="lg"
                    className="w-full bg-[#3B82F6] text-[#0B0B0B] hover:bg-[#3B82F6]/90 font-['Inter']"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Submitting..." : "Submit Booking Request"}
                  </Button>

                  {/* WhatsApp Button */}
                  <Button
                    type="button"
                    onClick={handleWhatsAppBooking}
                    size="lg"
                    variant="outline"
                    className="w-full border-[#25D366] text-[#25D366] hover:bg-[#25D366] hover:text-white font-['Inter']"
                  >
                    <MessageCircle className="mr-2" />
                    Book via WhatsApp
                  </Button>
                </form>
              )}
            </motion.div>
          </ScrollReveal>

          {/* Contact Info */}
          <ScrollReveal delay={0.2}>
            <div className="space-y-6">
              {/* Quick Contact */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-[#1a1a1a] rounded-lg p-6 border border-[#3B82F6]/20"
              >
                <h3 className="text-2xl font-['Playfair_Display'] font-bold text-white mb-6">
                  Contact Info
                </h3>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <Phone className="text-[#3B82F6] mt-1 flex-shrink-0" size={20} />
                    <div>
                      <p className="text-white font-['Inter']">Phone</p>
                      <a
                        href="tel:+919876543210"
                        className="text-gray-400 hover:text-[#3B82F6] transition-colors font-['Inter']"
                      >
                        +91 98765 43210
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <Mail className="text-[#3B82F6] mt-1 flex-shrink-0" size={20} />
                    <div>
                      <p className="text-white font-['Inter']">Email</p>
                      <a
                        href="mailto:info@saikirandigitals.com"
                        className="text-gray-400 hover:text-[#3B82F6] transition-colors font-['Inter']"
                      >
                        info@saikirandigitals.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <MapPin className="text-[#3B82F6] mt-1 flex-shrink-0" size={20} />
                    <div>
                      <p className="text-white font-['Inter']">Address</p>
                      <p className="text-gray-400 font-['Inter']">
                        123 Studio Street,<br />
                        Photography District,<br />
                        City 500001
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Business Hours */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-[#1a1a1a] rounded-lg p-6 border border-[#3B82F6]/20"
              >
                <h3 className="text-2xl font-['Playfair_Display'] font-bold text-white mb-6">
                  Business Hours
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between font-['Inter']">
                    <span className="text-gray-400">Monday - Friday</span>
                    <span className="text-white">9:00 AM - 7:00 PM</span>
                  </div>
                  <div className="flex justify-between font-['Inter']">
                    <span className="text-gray-400">Saturday</span>
                    <span className="text-white">10:00 AM - 6:00 PM</span>
                  </div>
                  <div className="flex justify-between font-['Inter']">
                    <span className="text-gray-400">Sunday</span>
                    <span className="text-white">By Appointment</span>
                  </div>
                </div>
              </motion.div>

              {/* Why Book */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-gradient-to-br from-[#3B82F6]/10 to-[#3B82F6]/5 rounded-lg p-6 border border-[#3B82F6]/20"
              >
                <h3 className="text-xl font-['Playfair_Display'] font-bold text-white mb-4">
                  Why Book With Us?
                </h3>
                <ul className="space-y-2">
                  {[
                    "10+ years of experience",
                    "Professional equipment",
                    "Quick turnaround time",
                    "Competitive pricing",
                    "Satisfaction guaranteed",
                  ].map((item) => (
                    <li key={item} className="flex items-center text-gray-300 font-['Inter']">
                      <CheckCircle className="text-[#3B82F6] mr-2 flex-shrink-0" size={16} />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </div>
  );
}