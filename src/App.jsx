import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import ColorThemePicker from "./components/ColorThemePicker";
import SkipToContent from "./components/SkipToContent";
import SectionSkeleton from "./components/SectionSkeleton";
import AdminPanel from "./components/Admin/AdminPanel";
import NotFound from "./components/NotFound";

// Lazy load secciones debajo del fold → primera carga más rápida
const Lunify = lazy(() => import("./components/Lunify"));
const Projects = lazy(() => import("./components/Projects"));
const Tecnologia = lazy(() => import("./components/Tecnologia"));
const Diario = lazy(() => import("./components/Diario"));
const Currently = lazy(() => import("./components/Currently"));
const Contact = lazy(() => import("./components/Contact"));

function MainSite() {
  return (
    <div className="min-h-screen">
      <SkipToContent />
      <Navbar />
      <main id="main-content" className="relative z-10">
        {/* Above the fold — eager */}
        <Hero />
        <About />

        {/* Below the fold — lazy */}
        <Suspense fallback={<SectionSkeleton minHeight="80vh" />}>
          <Lunify />
        </Suspense>
        <Suspense fallback={<SectionSkeleton minHeight="60vh" />}>
          <Projects />
        </Suspense>
        <Suspense fallback={<SectionSkeleton minHeight="70vh" />}>
          <Tecnologia />
        </Suspense>
        <Suspense fallback={<SectionSkeleton minHeight="50vh" />}>
          <Diario />
        </Suspense>
        <Suspense fallback={<SectionSkeleton minHeight="60vh" />}>
          <Currently />
        </Suspense>
        <Suspense fallback={<SectionSkeleton minHeight="70vh" />}>
          <Contact />
        </Suspense>
      </main>
      <Footer />
      <ScrollToTop />
      <ColorThemePicker />
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<MainSite />} />
      <Route path="/admin" element={<AdminPanel />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
