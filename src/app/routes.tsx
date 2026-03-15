import { createBrowserRouter } from "react-router";
import { RootLayout } from "./components/RootLayout";
import { HomePage } from "./pages/HomePage";
import { PortfolioPage } from "./pages/PortfolioPage";
import { ServicesPage } from "./pages/ServicesPage";
import { AboutPage } from "./pages/AboutPage";
import { BookingPage } from "./pages/BookingPage";
import { ContactPage } from "./pages/ContactPage";
import { AdminPage } from "./pages/AdminPage";
import { ReviewsPage } from "./pages/ReviewsPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, Component: HomePage },
      { path: "portfolio", Component: PortfolioPage },
      { path: "services", Component: ServicesPage },
      { path: "about", Component: AboutPage },
      { path: "reviews", Component: ReviewsPage },
      { path: "booking", Component: BookingPage },
      { path: "contact", Component: ContactPage },
      { path: "admin", Component: AdminPage },
    ],
  },
]);