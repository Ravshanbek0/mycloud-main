import { lazy } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import useTheme from "./lib/useTheme";

// Bosh sahifadan boshqa sahifalar alohida yuklanadi (kichikroq birinchi yuklama)
const Hosting = lazy(() => import("./pages/Hosting"));
const Vps = lazy(() => import("./pages/Vps"));
const Colocation = lazy(() => import("./pages/Colocation"));
const Nvr = lazy(() => import("./pages/Nvr"));
const Wb = lazy(() => import("./pages/Wb"));
const Ssl = lazy(() => import("./pages/Ssl"));
const About = lazy(() => import("./pages/About"));
const Payment = lazy(() => import("./pages/Payment"));
const Documents = lazy(() => import("./pages/Documents"));
const Contact = lazy(() => import("./pages/Contact"));
const Legal = lazy(() => import("./pages/Legal"));
const NotFound = lazy(() => import("./pages/NotFound"));

export default function App() {
  const { isDark } = useTheme();
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="hosting" element={<Hosting />} />
          <Route path="vps-servers" element={<Vps />} />
          <Route path="colocation" element={<Colocation />} />
          <Route path="onlinenvr" element={<Nvr />} />
          <Route path="wb" element={<Wb />} />
          <Route path="ssl-certificate" element={<Ssl />} />
          <Route path="about-us" element={<About />} />
          <Route path="payment" element={<Payment />} />
          <Route path="documents" element={<Documents />} />
          <Route path="contact-us" element={<Contact />} />
          <Route path="terms-of-service" element={<Legal doc="terms" />} />
          <Route path="privacy-policy" element={<Legal doc="privacy" />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
      <ToastContainer position="top-right" autoClose={4000} newestOnTop theme={isDark ? "dark" : "light"} />
    </BrowserRouter>
  );
}
