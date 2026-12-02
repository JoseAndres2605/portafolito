import { Routes, Route } from "react-router-dom";
import Preloader from "./components/Preloader";
import BackgroundBlobs from "./components/BackgroundBlobs";
import ScrollProgress from "./components/ScrollProgress";
import CursorGlow from "./components/CursorGlow";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Stats from "./components/Stats";
import Skills from "./components/Skills";
import Marquee from "./components/Marquee";
import Projects from "./components/Projects";
import GitHubProjects from "./components/GitHubProjects";
import Experience from "./components/Experience";
import Testimonials from "./components/Testimonials";
import Currently from "./components/Currently";
import AccentColorPicker from "./components/AccentColorPicker";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import BottomNav from "./components/BottomNav";
import SkipToContent from "./components/SkipToContent";
import SectionIndicator from "./components/SectionIndicator";
import CommandPalette from "./components/CommandPalette";
import AdminPanel from "./components/Admin/AdminPanel";
import NotFound from "./components/NotFound";

function MainSite() {
  return (
    <div className="min-h-screen">
      <SkipToContent />
      <Preloader />
      <ScrollProgress />
      <CursorGlow />
      <BackgroundBlobs />
      <Navbar />
      <div className="hide-on-touch"><SectionIndicator /></div>
      <CommandPalette />
      <main id="main-content" className="relative z-10">
        <Hero />
        <About />
        <Stats />
        <Skills />
        <Marquee />
        <Projects />
        <GitHubProjects />
        <Experience />
        <Currently />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
      <BottomNav />
      <AccentColorPicker />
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
