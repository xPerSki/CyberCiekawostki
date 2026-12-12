import { useEffect, useLayoutEffect, useState } from "react";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import CuriositiesSection from "./components/CuriositiesSection.jsx";
import CryptoSection from "./components/CryptoSection.jsx";
import FlashcardsSection from "./components/FlashcardsSection.jsx";
import QuizSection from "./components/QuizSection.jsx";
import FaqSection from "./components/FaqSection.jsx";
import Footer from "./components/Footer.jsx";
import {
  CURIOSITY_ITEMS,
  CRYPTO_ITEMS,
  FAQ_ITEMS,
  FOOTER_SECTION_LINKS,
  LEARNING_LINKS,
  NAV_LINKS,
  STATS
} from "./data.jsx";

function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const updateVisibility = () => setVisible(window.scrollY > 340);
    window.addEventListener("scroll", updateVisibility, { passive: true });
    return () => window.removeEventListener("scroll", updateVisibility);
  }, []);

  return (
    <button
      className={`to-top${visible ? " visible" : ""}`}
      id="toTop"
      type="button"
      aria-label="Wróć na górę strony"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    >
      ↑
    </button>
  );
}

export default function App() {
  useLayoutEffect(() => {
    document.documentElement.classList.add("js");
    const items = document.querySelectorAll(".reveal");
    if (!items.length) return undefined;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!("IntersectionObserver" in window) || reducedMotion) {
      items.forEach((item) => item.classList.add("visible"));
      return undefined;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">Przejdź do treści</a>
      <Header links={NAV_LINKS} />
      <main id="main">
        <Hero stats={STATS} />
        <CuriositiesSection items={CURIOSITY_ITEMS} />
        <CryptoSection items={CRYPTO_ITEMS} />
        <FlashcardsSection />
        <QuizSection />
        <FaqSection items={FAQ_ITEMS} />
      </main>
      <Footer sectionLinks={FOOTER_SECTION_LINKS} learningLinks={LEARNING_LINKS} year={new Date().getFullYear()} />
      <BackToTop />
    </>
  );
}
