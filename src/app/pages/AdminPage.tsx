import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Calendar, MapPin, Mail, Phone, User, MessageSquare, Trash2, RefreshCw, Filter, Search, CheckCircle, Clock, XCircle } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { ScrollReveal } from "../components/ScrollReveal";
import { toast } from "sonner";
import { projectId, publicAnonKey } from "/utils/supabase/info";

interface Booking {
  id: string;
  name: string;
  phone: string;
  email: string;
  eventType: string;
  eventDate: string;
  location: string;
  message: string;
  submittedAt: string;
  status: "pending" | "confirmed" | "completed" | "cancelled";
}

export function AdminPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [filteredBookings, setFilteredBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-4f64ae15/bookings`,
        {
          method: "GET",
          headers: {
            "Authorization": `Bearer ${publicAnonKey}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to fetch bookings");
      }

      setBookings(data.bookings || []);
      setFilteredBookings(data.bookings || []);
    } catch (error) {
      console.error("Error fetching bookings:", error);
      toast.error("Failed to load bookings");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  useEffect(() => {
    let filtered = bookings;

    // Filter by status
    if (statusFilter !== "all") {
      filtered = filtered.filter((b) => b.status === statusFilter);
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(
        (b) =>
          b.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          b.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
          b.phone.includes(searchTerm) ||
          b.eventType.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredBookings(filtered);
  }, [searchTerm, statusFilter, bookings]);

  const updateBookingStatus = async (bookingId: string, newStatus: string) => {
    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-4f64ae15/bookings/${bookingId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${publicAnonKey}`,
          },
          body: JSON.stringify({ status: newStatus }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to update booking");
      }

      toast.success("Booking status updated");
      fetchBookings();
    } catch (error) {
      console.error("Error updating booking:", error);
      toast.error("Failed to update booking status");
    }
  };

  const deleteBooking = async (bookingId: string) => {
    if (!confirm("Are you sure you want to delete this booking?")) return;

    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-4f64ae15/bookings/${bookingId}`,
        {
          method: "DELETE",
          headers: {
            "Authorization": `Bearer ${publicAnonKey}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to delete booking");
      }

      toast.success("Booking deleted");
      fetchBookings();
      setSelectedBooking(null);
    } catch (error) {
      console.error("Error deleting booking:", error);
      toast.error("Failed to delete booking");
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "text-blue-400 bg-blue-400/10";
      case "confirmed":
        return "text-blue-400 bg-blue-400/10";
      case "completed":
        return "text-green-400 bg-green-400/10";
      case "cancelled":
        return "text-red-400 bg-red-400/10";
      default:
        return "text-gray-400 bg-gray-400/10";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pending":
        return <Clock size={16} />;
      case "confirmed":
        return <CheckCircle size={16} />;
      case "completed":
        return <CheckCircle size={16} />;
      case "cancelled":
        return <XCircle size={16} />;
      default:
        return <Clock size={16} />;
    }
  };

  const stats = {
    total: bookings.length,
    pending: bookings.filter((b) => b.status === "pending").length,
    confirmed: bookings.filter((b) => b.status === "confirmed").length,
    completed: bookings.filter((b) => b.status === "completed").length,
  };

  return (
    <div className="min-h-screen pt-32 pb-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <ScrollReveal>
          <div className="mb-12">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
              <div>
                <h1 className="text-5xl md:text-6xl font-['Playfair_Display'] font-bold text-white mb-4">
                  Admin <span className="text-primary">Dashboard</span>
                </h1>
                <p className="text-xl text-muted-foreground font-['Inter']">
                  Manage all booking requests
                </p>
              </div>
              <Button
                onClick={fetchBookings}
                className="mt-4 md:mt-0 bg-primary text-primary-foreground hover:bg-primary/90"
              >
                <RefreshCw className="mr-2" size={20} />
                Refresh
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-card rounded-lg p-6 border border-border"
              >
                <p className="text-muted-foreground font-['Inter'] text-sm mb-1">Total Bookings</p>
                <p className="text-3xl font-bold text-white font-['Playfair_Display']">{stats.total}</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-card rounded-lg p-6 border border-blue-400/20"
              >
                <p className="text-blue-400 font-['Inter'] text-sm mb-1">Pending</p>
                <p className="text-3xl font-bold text-white font-['Playfair_Display']">{stats.pending}</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-card rounded-lg p-6 border border-blue-400/20"
              >
                <p className="text-blue-400 font-['Inter'] text-sm mb-1">Confirmed</p>
                <p className="text-3xl font-bold text-white font-['Playfair_Display']">{stats.confirmed}</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-card rounded-lg p-6 border border-green-400/20"
              >
                <p className="text-green-400 font-['Inter'] text-sm mb-1">Completed</p>
                <p className="text-3xl font-bold text-white font-['Playfair_Display']">{stats.completed}</p>
              </motion.div>
            </div>
          </div>
        </ScrollReveal>

        {/* Filters */}
        <ScrollReveal>
          <div className="bg-card rounded-lg p-6 border border-border mb-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
                <Input
                  type="text"
                  placeholder="Search by name, email, phone, or event type..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-12 bg-background border-border text-foreground font-['Inter']"
                />
              </div>
              <div className="relative">
                <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground z-10" size={20} />
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="pl-12 bg-background border-border text-foreground font-['Inter']">
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="confirmed">Confirmed</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                    <SelectItem value="cancelled">Cancelled</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Bookings List */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Bookings Cards */}
          <div className="lg:col-span-2 space-y-4">
            {loading ? (
              <div className="text-center py-12">
                <RefreshCw className="animate-spin text-primary mx-auto mb-4" size={48} />
                <p className="text-muted-foreground font-['Inter']">Loading bookings...</p>
              </div>
            ) : filteredBookings.length === 0 ? (
              <div className="text-center py-12 bg-card rounded-lg border border-border">
                <p className="text-muted-foreground font-['Inter'] text-lg">No bookings found</p>
              </div>
            ) : (
              filteredBookings.map((booking, index) => (
                <motion.div
                  key={booking.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => setSelectedBooking(booking)}
                  className={`bg-card rounded-lg p-6 border cursor-pointer transition-all hover:border-primary/50 ${
                    selectedBooking?.id === booking.id ? "border-primary" : "border-border"
                  }`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-['Playfair_Display'] font-bold text-white mb-1">
                        {booking.name}
                      </h3>
                      <p className="text-sm text-muted-foreground font-['Inter']">
                        {formatDate(booking.submittedAt)}
                      </p>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1 ${getStatusColor(
                        booking.status
                      )}`}
                    >
                      {getStatusIcon(booking.status)}
                      {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                    </span>
                  </div>

                  <div className="space-y-2 text-sm">
                    <div className="flex items-center text-muted-foreground font-['Inter']">
                      <Calendar className="mr-2 flex-shrink-0" size={16} />
                      <span className="text-white">{booking.eventType}</span>
                      <span className="mx-2">•</span>
                      <span>{new Date(booking.eventDate).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center text-muted-foreground font-['Inter']">
                      <MapPin className="mr-2 flex-shrink-0" size={16} />
                      {booking.location}
                    </div>
                    <div className="flex items-center text-muted-foreground font-['Inter']">
                      <Phone className="mr-2 flex-shrink-0" size={16} />
                      {booking.phone}
                    </div>
                    <div className="flex items-center text-muted-foreground font-['Inter']">
                      <Mail className="mr-2 flex-shrink-0" size={16} />
                      {booking.email}
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </div>

          {/* Booking Details Panel */}
          <div className="lg:col-span-1">
            {selectedBooking ? (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-card rounded-lg p-6 border border-border sticky top-32"
              >
                <h2 className="text-2xl font-['Playfair_Display'] font-bold text-white mb-6">
                  Booking Details
                </h2>

                <div className="space-y-4 mb-6">
                  <div>
                    <label className="text-xs text-muted-foreground font-['Inter'] uppercase mb-1 block">
                      Client Name
                    </label>
                    <div className="flex items-center">
                      <User className="mr-2 text-primary" size={18} />
                      <p className="text-white font-['Inter']">{selectedBooking.name}</p>
                    </div>
                  </div>

                  <div>
                    <label className="text-xs text-muted-foreground font-['Inter'] uppercase mb-1 block">
                      Phone Number
                    </label>
                    <div className="flex items-center">
                      <Phone className="mr-2 text-primary" size={18} />
                      <a
                        href={`tel:${selectedBooking.phone}`}
                        className="text-white hover:text-primary transition-colors font-['Inter']"
                      >
                        {selectedBooking.phone}
                      </a>
                    </div>
                  </div>

                  <div>
                    <label className="text-xs text-muted-foreground font-['Inter'] uppercase mb-1 block">
                      Email Address
                    </label>
                    <div className="flex items-center">
                      <Mail className="mr-2 text-primary" size={18} />
                      <a
                        href={`mailto:${selectedBooking.email}`}
                        className="text-white hover:text-primary transition-colors font-['Inter'] break-all"
                      >
                        {selectedBooking.email}
                      </a>
                    </div>
                  </div>

                  <div>
                    <label className="text-xs text-muted-foreground font-['Inter'] uppercase mb-1 block">
                      Event Type
                    </label>
                    <p className="text-white font-['Inter']">{selectedBooking.eventType}</p>
                  </div>

                  <div>
                    <label className="text-xs text-muted-foreground font-['Inter'] uppercase mb-1 block">
                      Event Date
                    </label>
                    <div className="flex items-center">
                      <Calendar className="mr-2 text-primary" size={18} />
                      <p className="text-white font-['Inter']">
                        {new Date(selectedBooking.eventDate).toLocaleDateString("en-US", {
                          weekday: "long",
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </p>
                    </div>
                  </div>

                  <div>
                    <label className="text-xs text-muted-foreground font-['Inter'] uppercase mb-1 block">
                      Location
                    </label>
                    <div className="flex items-center">
                      <MapPin className="mr-2 text-primary" size={18} />
                      <p className="text-white font-['Inter']">{selectedBooking.location}</p>
                    </div>
                  </div>

                  {selectedBooking.message && (
                    <div>
                      <label className="text-xs text-muted-foreground font-['Inter'] uppercase mb-1 block">
                        Additional Details
                      </label>
                      <div className="flex items-start">
                        <MessageSquare className="mr-2 text-primary mt-1 flex-shrink-0" size={18} />
                        <p className="text-white font-['Inter']">{selectedBooking.message}</p>
                      </div>
                    </div>
                  )}

                  <div>
                    <label className="text-xs text-muted-foreground font-['Inter'] uppercase mb-1 block">
                      Submitted At
                    </label>
                    <p className="text-white font-['Inter']">{formatDate(selectedBooking.submittedAt)}</p>
                  </div>
                </div>

                <div className="space-y-3 mb-4">
                  <label className="text-xs text-muted-foreground font-['Inter'] uppercase mb-2 block">
                    Update Status
                  </label>
                  <Select
                    value={selectedBooking.status}
                    onValueChange={(value) => updateBookingStatus(selectedBooking.id, value)}
                  >
                    <SelectTrigger className="bg-background border-border text-foreground font-['Inter']">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="confirmed">Confirmed</SelectItem>
                      <SelectItem value="completed">Completed</SelectItem>
                      <SelectItem value="cancelled">Cancelled</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button
                  onClick={() => deleteBooking(selectedBooking.id)}
                  variant="destructive"
                  className="w-full"
                >
                  <Trash2 className="mr-2" size={18} />
                  Delete Booking
                </Button>
              </motion.div>
            ) : (
              <div className="bg-card rounded-lg p-12 border border-border text-center sticky top-32">
                <Calendar className="mx-auto mb-4 text-muted-foreground" size={48} />
                <p className="text-muted-foreground font-['Inter']">
                  Select a booking to view details
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
