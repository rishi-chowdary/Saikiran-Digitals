import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";
const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Health check endpoint
app.get("/make-server-4f64ae15/health", (c) => {
  return c.json({ status: "ok" });
});

// Submit a new booking
app.post("/make-server-4f64ae15/bookings", async (c) => {
  try {
    const body = await c.req.json();
    
    // Validate required fields
    if (!body.name || !body.phone || !body.email || !body.eventType || !body.eventDate || !body.location) {
      return c.json({ error: "Missing required fields" }, 400);
    }

    // Create booking object with timestamp and unique ID
    const bookingId = `booking_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const booking = {
      id: bookingId,
      name: body.name,
      phone: body.phone,
      email: body.email,
      eventType: body.eventType,
      eventDate: body.eventDate,
      location: body.location,
      message: body.message || "",
      submittedAt: new Date().toISOString(),
      status: "pending"
    };

    // Store in key-value store
    await kv.set(bookingId, booking);

    console.log(`New booking created: ${bookingId} for ${body.name}`);

    return c.json({ 
      success: true, 
      message: "Booking submitted successfully",
      bookingId: bookingId 
    });
  } catch (error) {
    console.error("Error submitting booking:", error);
    return c.json({ error: `Failed to submit booking: ${error}` }, 500);
  }
});

// Get all bookings
app.get("/make-server-4f64ae15/bookings", async (c) => {
  try {
    // Get all bookings from key-value store with prefix "booking_"
    const bookings = await kv.getByPrefix("booking_");
    
    // Sort by submitted date (newest first)
    bookings.sort((a, b) => {
      return new Date(b.value.submittedAt).getTime() - new Date(a.value.submittedAt).getTime();
    });

    return c.json({ 
      success: true,
      count: bookings.length,
      bookings: bookings.map(b => b.value)
    });
  } catch (error) {
    console.error("Error fetching bookings:", error);
    return c.json({ error: `Failed to fetch bookings: ${error}` }, 500);
  }
});

// Get a single booking by ID
app.get("/make-server-4f64ae15/bookings/:id", async (c) => {
  try {
    const bookingId = c.req.param("id");
    const booking = await kv.get(bookingId);

    if (!booking) {
      return c.json({ error: "Booking not found" }, 404);
    }

    return c.json({ 
      success: true,
      booking: booking
    });
  } catch (error) {
    console.error("Error fetching booking:", error);
    return c.json({ error: `Failed to fetch booking: ${error}` }, 500);
  }
});

// Update booking status
app.put("/make-server-4f64ae15/bookings/:id", async (c) => {
  try {
    const bookingId = c.req.param("id");
    const body = await c.req.json();
    
    const booking = await kv.get(bookingId);
    
    if (!booking) {
      return c.json({ error: "Booking not found" }, 404);
    }

    // Update status
    const updatedBooking = {
      ...booking,
      status: body.status || booking.status,
      updatedAt: new Date().toISOString()
    };

    await kv.set(bookingId, updatedBooking);

    return c.json({ 
      success: true,
      message: "Booking updated successfully",
      booking: updatedBooking
    });
  } catch (error) {
    console.error("Error updating booking:", error);
    return c.json({ error: `Failed to update booking: ${error}` }, 500);
  }
});

// Delete a booking
app.delete("/make-server-4f64ae15/bookings/:id", async (c) => {
  try {
    const bookingId = c.req.param("id");
    await kv.del(bookingId);

    return c.json({ 
      success: true,
      message: "Booking deleted successfully"
    });
  } catch (error) {
    console.error("Error deleting booking:", error);
    return c.json({ error: `Failed to delete booking: ${error}` }, 500);
  }
});

// Submit a new review
app.post("/make-server-4f64ae15/reviews", async (c) => {
  try {
    const body = await c.req.json();
    
    // Validate required fields
    if (!body.name || !body.email || !body.rating || !body.eventType || !body.review) {
      return c.json({ error: "Missing required fields" }, 400);
    }

    // Validate rating is between 1 and 5
    if (body.rating < 1 || body.rating > 5) {
      return c.json({ error: "Rating must be between 1 and 5" }, 400);
    }

    // Create review object with timestamp and unique ID
    const reviewId = `review_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const review = {
      id: reviewId,
      name: body.name,
      email: body.email,
      rating: parseInt(body.rating),
      eventType: body.eventType,
      review: body.review,
      submittedAt: new Date().toISOString(),
    };

    // Store in key-value store
    await kv.set(reviewId, review);

    console.log(`New review created: ${reviewId} by ${body.name} with rating ${body.rating}`);

    return c.json({ 
      success: true, 
      message: "Review submitted successfully",
      reviewId: reviewId 
    });
  } catch (error) {
    console.error("Error submitting review:", error);
    return c.json({ error: `Failed to submit review: ${error}` }, 500);
  }
});

// Get all reviews
app.get("/make-server-4f64ae15/reviews", async (c) => {
  try {
    // Get all reviews from key-value store with prefix "review_"
    const reviews = await kv.getByPrefix("review_");
    
    // Sort by submitted date (newest first)
    reviews.sort((a, b) => {
      return new Date(b.value.submittedAt).getTime() - new Date(a.value.submittedAt).getTime();
    });

    return c.json({ 
      success: true,
      count: reviews.length,
      reviews: reviews.map(r => r.value)
    });
  } catch (error) {
    console.error("Error fetching reviews:", error);
    return c.json({ error: `Failed to fetch reviews: ${error}` }, 500);
  }
});

// Get a single review by ID
app.get("/make-server-4f64ae15/reviews/:id", async (c) => {
  try {
    const reviewId = c.req.param("id");
    const review = await kv.get(reviewId);

    if (!review) {
      return c.json({ error: "Review not found" }, 404);
    }

    return c.json({ 
      success: true,
      review: review
    });
  } catch (error) {
    console.error("Error fetching review:", error);
    return c.json({ error: `Failed to fetch review: ${error}` }, 500);
  }
});

// Delete a review (for admin purposes)
app.delete("/make-server-4f64ae15/reviews/:id", async (c) => {
  try {
    const reviewId = c.req.param("id");
    await kv.del(reviewId);

    return c.json({ 
      success: true,
      message: "Review deleted successfully"
    });
  } catch (error) {
    console.error("Error deleting review:", error);
    return c.json({ error: `Failed to delete review: ${error}` }, 500);
  }
});

Deno.serve(app.fetch);