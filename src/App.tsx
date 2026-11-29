import Navbar from "./components/Navbar.tsx";
import Footer from "./components/Footer.tsx";
import Dashboard from "./sections/Dashboard.tsx";
import About from "./sections/About.tsx";
import Certificates from "./sections/Certificates.tsx";
import Projects from "./sections/Projects.tsx";
import Skills from "./sections/Skills.tsx";
import Contact from "./sections/Contact.tsx";
import Writing from "./sections/Writing.tsx";
import { useEditorialMotion } from "./hooks/useEditorialMotion.ts";
import { Navigate, Route, Routes } from "react-router-dom";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import ProjectDetail from "./sections/ProjectDetail.tsx";

function HomePage() {
  const { pathname, hash } = useLocation();
  useEditorialMotion();
  useEffect(() => {
    if (pathname !== "/" || !hash) return;
    window.requestAnimationFrame(() => document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" }));
  }, [pathname, hash]);

  return (
    <div className="site">
      <Navbar />
      <main>
        <div className="hero-about-stack">
          <Dashboard />
          <About />
        </div>
        <Skills />
        <Projects />
        <Certificates />
        <Writing />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return <Routes>
    <Route path="/" element={<HomePage />} />
    <Route path="/projects/:projectId" element={<ProjectDetail />} />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>;
}

export default App;
