import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Star, Quote, Send, CheckCircle2, Sparkles } from "lucide-react";
import { ScrollReveal } from "../components/ScrollReveal";
import { Button } from "../components/ui/button";
import { projectId, publicAnonKey } from "/utils/supabase/info";

interface Review {
  id: string;
  name: string;
  email: string;
  rating: number;
  eventType: string;
  review: string;
  submittedAt: string;
}

export function ReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    rating: 5,
    eventType: "",
    review: "",
  });

  // Fetch reviews on mount
  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-4f64ae15/reviews`,
        {
          headers: {
            Authorization: `Bearer ${publicAnonKey}`,
          },
        }
      );

      if (response.ok) {
        const data = await response.json();
        setReviews(data.reviews || []);
      }
    } catch (error) {
      console.error("Error fetching reviews:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-4f64ae15/reviews`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${publicAnonKey}`,
          },
          body: JSON.stringify(formData),
        }
      );

      if (response.ok) {
        setShowSuccess(true);
        setFormData({
          name: "",
          email: "",
          rating: 5,
          eventType: "",
          review: "",
        });
        
        // Refresh reviews
        fetchReviews();

        // Hide success message after 5 seconds
        setTimeout(() => setShowSuccess(false), 5000);
      } else {
        const error = await response.json();
        console.error("Error submitting review:", error);
        alert("Failed to submit review. Please try again.");
      }
    } catch (error) {
      console.error("Error submitting review:", error);
      alert("Failed to submit review. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const renderStars = (rating: number, interactive = false, onClick?: (rating: number) => void) => {
    return (
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <motion.button
            key={star}
            type="button"
            whileHover={interactive ? { scale: 1.2, rotate: 15 } : {}}
            whileTap={interactive ? { scale: 0.9 } : {}}
            onClick={() => interactive && onClick && onClick(star)}
            disabled={!interactive}
            className={interactive ? "cursor-pointer" : "cursor-default"}
          >
            <Star
              size={interactive ? 28 : 20}
              className={
                star <= rating
                  ? "fill-[#00D4FF] text-[#00D4FF] drop-shadow-[0_0_8px_rgba(0,212,255,0.6)]"
                  : "fill-transparent text-gray-600"
              }
            />
          </motion.button>
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen pt-32 pb-20 px-4 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-96 h-96 bg-[#00D4FF]/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#8B5CF6]/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <ScrollReveal>
          <div className="text-center mb-16">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#00D4FF]/20 to-[#8B5CF6]/20 border border-[#00D4FF]/30 mb-6"
            >
              <Sparkles size={18} className="text-[#00D4FF]" />
              <span className="text-sm font-['Inter'] text-gray-300">Client Testimonials</span>
            </motion.div>
            <h1 className="text-5xl md:text-7xl font-['Playfair_Display'] font-bold text-white mb-4">
              Client <span className="gradient-text neon-glow">Reviews</span>
            </h1>
            <p className="text-xl text-gray-400 font-['Inter'] max-w-3xl mx-auto">
              Hear from our happy clients about their experience with Saikiran Digitals
            </p>
          </div>
        </ScrollReveal>

        {/* Success Message */}
        <AnimatePresence>
          {showSuccess && (
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.9 }}
              className="fixed top-24 right-4 glass-morphism text-white px-6 py-4 rounded-2xl shadow-2xl z-50 flex items-center gap-3 border border-[#00D4FF]/30"
            >
              <CheckCircle2 size={24} className="text-[#00D4FF]" />
              <div>
                <p className="font-semibold font-['Inter']">Thank you for your review!</p>
                <p className="text-sm text-gray-300 font-['Inter']">Your feedback has been submitted successfully.</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-20">
          {/* Review Form */}
          <div className="lg:col-span-1">
            <ScrollReveal>
              <motion.div
                whileHover={{ y: -5 }}
                className="glass-morphism p-8 rounded-3xl border border-[#00D4FF]/30 shadow-2xl card-3d relative overflow-hidden"
              >
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#00D4FF]/5 to-[#8B5CF6]/5 pointer-events-none rounded-3xl"></div>
                
                <div className="relative z-10">
                  <h2 className="text-3xl font-['Playfair_Display'] font-bold text-white mb-6 flex items-center gap-3">
                    <Quote className="text-[#00D4FF]" />
                    <span className="gradient-text">Share Your Experience</span>
                  </h2>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label className="block text-gray-300 font-['Inter'] mb-2 text-sm">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 bg-[#0A0E1A]/50 border border-[#00D4FF]/30 rounded-xl text-white font-['Inter'] focus:outline-none focus:border-[#00D4FF] focus:shadow-lg focus:shadow-[#00D4FF]/20 transition-all"
                        placeholder="John Doe"
                      />
                    </div>

                    <div>
                      <label className="block text-gray-300 font-['Inter'] mb-2 text-sm">
                        Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 bg-[#0A0E1A]/50 border border-[#00D4FF]/30 rounded-xl text-white font-['Inter'] focus:outline-none focus:border-[#00D4FF] focus:shadow-lg focus:shadow-[#00D4FF]/20 transition-all"
                        placeholder="john@example.com"
                      />
                    </div>

                    <div>
                      <label className="block text-gray-300 font-['Inter'] mb-2 text-sm">
                        Event Type *
                      </label>
                      <select
                        name="eventType"
                        value={formData.eventType}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 bg-[#0A0E1A]/50 border border-[#00D4FF]/30 rounded-xl text-white font-['Inter'] focus:outline-none focus:border-[#00D4FF] focus:shadow-lg focus:shadow-[#00D4FF]/20 transition-all"
                      >
                        <option value="">Select Event Type</option>
                        <option value="Wedding">Wedding</option>
                        <option value="Pre-Wedding">Pre-Wedding</option>
                        <option value="Engagement">Engagement</option>
                        <option value="Birthday">Birthday</option>
                        <option value="Corporate Event">Corporate Event</option>
                        <option value="Portrait">Portrait</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-gray-300 font-['Inter'] mb-3 text-sm">
                        Your Rating *
                      </label>
                      {renderStars(formData.rating, true, (rating) =>
                        setFormData((prev) => ({ ...prev, rating }))
                      )}
                    </div>

                    <div>
                      <label className="block text-gray-300 font-['Inter'] mb-2 text-sm">
                        Your Review *
                      </label>
                      <textarea
                        name="review"
                        value={formData.review}
                        onChange={handleInputChange}
                        required
                        rows={6}
                        className="w-full px-4 py-3 bg-[#0A0E1A]/50 border border-[#00D4FF]/30 rounded-xl text-white font-['Inter'] focus:outline-none focus:border-[#00D4FF] focus:shadow-lg focus:shadow-[#00D4FF]/20 transition-all resize-none"
                        placeholder="Share your experience with us..."
                      />
                    </div>

                    <Button
                      type="submit"
                      disabled={submitting}
                      className="w-full bg-gradient-to-r from-[#00D4FF] to-[#8B5CF6] text-white hover:shadow-2xl hover:shadow-[#00D4FF]/40 font-['Inter'] py-6 text-lg flex items-center justify-center gap-2 rounded-xl border-0 transition-all"
                    >
                      {submitting ? (
                        <>
                          <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                          Submitting...
                        </>
                      ) : (
                        <>
                          <Send size={20} />
                          Submit Review
                        </>
                      )}
                    </Button>
                  </form>
                </div>
              </motion.div>
            </ScrollReveal>
          </div>

          {/* Reviews Display */}
          <div className="lg:col-span-2">
            <h2 className="text-3xl font-['Playfair_Display'] font-bold text-white mb-8 flex items-center gap-3">
              <span>What Our</span>
              <span className="gradient-text">Clients Say</span>
            </h2>

            {loading ? (
              <div className="text-center py-20">
                <div className="inline-block h-16 w-16 border-4 border-solid border-[#00D4FF] border-r-transparent rounded-full animate-spin"></div>
                <p className="text-gray-400 font-['Inter'] mt-6 text-lg">Loading reviews...</p>
              </div>
            ) : reviews.length === 0 ? (
              <ScrollReveal>
                <div className="glass-morphism p-12 rounded-3xl border border-[#00D4FF]/30 text-center">
                  <Quote size={56} className="text-[#00D4FF] mx-auto mb-6 opacity-50" />
                  <p className="text-gray-400 font-['Inter'] text-lg">
                    No reviews yet. Be the first to share your experience!
                  </p>
                </div>
              </ScrollReveal>
            ) : (
              <div className="space-y-6">
                {reviews.map((review, index) => (
                  <ScrollReveal key={review.id} delay={index * 0.1}>
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      whileHover={{ scale: 1.02, y: -5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                      className="glass-morphism p-8 rounded-3xl border border-[#00D4FF]/20 shadow-xl relative overflow-hidden card-3d group"
                    >
                      {/* Hover gradient overlay */}
                      <div className="absolute inset-0 bg-gradient-to-r from-[#00D4FF]/0 via-[#8B5CF6]/5 to-[#E879F9]/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
                      
                      <div className="relative z-10">
                        <div className="flex items-start justify-between mb-6">
                          <div>
                            <h3 className="text-2xl font-['Playfair_Display'] font-bold text-white mb-1">
                              {review.name}
                            </h3>
                            <p className="text-[#00D4FF] font-['Inter'] text-sm flex items-center gap-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#00D4FF]"></span>
                              {review.eventType}
                            </p>
                          </div>
                          <div className="flex flex-col items-end gap-2">
                            {renderStars(review.rating)}
                            <span className="text-xs text-gray-500 font-['Inter']">
                              {review.rating}.0 / 5.0
                            </span>
                          </div>
                        </div>

                        <div className="relative">
                          <Quote size={48} className="text-[#00D4FF]/20 absolute -top-4 -left-2" />
                          <p className="text-gray-300 font-['Inter'] leading-relaxed pl-10 text-lg">
                            "{review.review}"
                          </p>
                        </div>

                        <div className="mt-6 flex items-center justify-between">
                          <div className="text-gray-500 font-['Inter'] text-sm">
                            {new Date(review.submittedAt).toLocaleDateString("en-US", {
                              year: "numeric",
                              month: "long",
                              day: "numeric",
                            })}
                          </div>
                          <div className="flex gap-1">
                            {Array.from({ length: review.rating }).map((_, i) => (
                              <div
                                key={i}
                                className="w-2 h-2 rounded-full bg-gradient-to-r from-[#00D4FF] to-[#8B5CF6]"
                              ></div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  </ScrollReveal>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Stats Section */}
        {reviews.length > 0 && (
          <ScrollReveal>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
              <motion.div
                whileHover={{ scale: 1.05, y: -5 }}
                className="glass-morphism p-8 rounded-3xl border border-[#00D4FF]/30 text-center card-3d relative overflow-hidden group"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#00D4FF]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                <div className="relative z-10">
                  <div className="text-6xl font-['Playfair_Display'] font-bold gradient-text mb-3">
                    {reviews.length}
                  </div>
                  <p className="text-gray-400 font-['Inter'] text-lg">Total Reviews</p>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05, y: -5 }}
                className="glass-morphism p-8 rounded-3xl border border-[#8B5CF6]/30 text-center card-3d relative overflow-hidden group"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#8B5CF6]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                <div className="relative z-10">
                  <div className="text-6xl font-['Playfair_Display'] font-bold gradient-text mb-3">
                    {(
                      reviews.reduce((sum, review) => sum + review.rating, 0) /
                      reviews.length
                    ).toFixed(1)}
                  </div>
                  <p className="text-gray-400 font-['Inter'] text-lg">Average Rating</p>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05, y: -5 }}
                className="glass-morphism p-8 rounded-3xl border border-[#E879F9]/30 text-center card-3d relative overflow-hidden group"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#E879F9]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                <div className="relative z-10">
                  <div className="text-6xl font-['Playfair_Display'] font-bold gradient-text mb-3">
                    {Math.round(
                      (reviews.filter((r) => r.rating === 5).length / reviews.length) * 100
                    )}
                    %
                  </div>
                  <p className="text-gray-400 font-['Inter'] text-lg">5-Star Reviews</p>
                </div>
              </motion.div>
            </div>
          </ScrollReveal>
        )}
      </div>
    </div>
  );
}
