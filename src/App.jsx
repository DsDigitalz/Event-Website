import { useEffect } from "react";
import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import AboutSection from "./Components/AboutSection";
import EventCards from "./Components/EventCards";
import SpeakersSection from "./Components/SpeakersSection";
import SpeakersHeading from "./Components/SpeakersHeading";
import ScheduleComponent from "./Components/ScheduleComponent";
import TeamComponents from "./Components/TeamComponents";
import PhotoText from "./Components/PhotoText";
import PhotoGallery from "./Components/PhotoGallery";
import CallToAction from "./Components/CallToAction";
import Footer from "./Components/Footer";

export default function App() {
  useEffect(() => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -24px 0px" }
    );

    const targets = document.querySelectorAll("[data-reveal]");
    targets.forEach((target) => {
      target.classList.add("reveal-ready");
      observer.observe(target);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Navbar />
      <main id="main-content">
        <Hero />
        <AboutSection />
        <EventCards />
        <SpeakersHeading />
        <SpeakersSection />
        <ScheduleComponent />
        <TeamComponents />
        <PhotoText />
        <PhotoGallery />
        <CallToAction />
      </main>
      <Footer />
    </>
  );
}
