import { SpeedInsights } from "@vercel/speed-insights/react";
import { Analytics } from "@vercel/analytics/react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Experience from "./components/Experience";
import About from "./components/About";
import Technologies from "./components/Technologies";
import Projects from "./components/Projects";
import Leadership from "./components/Leadership";
import Contact from "./components/Contact";

const App = () => {
  return (
    <div className="min-h-screen overflow-x-hidden bg-bg text-ink antialiased">
      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-overlay focus:rounded-lg focus:bg-blue-btn focus:px-4 focus:py-2 focus:font-medium focus:text-blue-contrast"
      >
        Skip to content
      </a>

      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <Navbar />
        <main>
          {/* Work first: recruiters see the pitch, then the proof, before the story. */}
          <section id="home"><Hero /></section>
          <section id="experiences"><Experience /></section>
          <section id="about"><About /></section>
          <section id="technologies"><Technologies /></section>
          <section id="projects"><Projects /></section>
          <section id="leadership"><Leadership /></section>
          <section id="contact"><Contact /></section>
        </main>
      </div>

      <SpeedInsights />
      <Analytics />
    </div>
  );
};

export default App;
