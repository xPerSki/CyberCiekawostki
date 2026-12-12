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

export default function App() {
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
      <button className="to-top" id="toTop" type="button" aria-label="Wróć na górę strony">↑</button>
    </>
  );
}
