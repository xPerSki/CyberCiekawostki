import { useState } from "react";
import { FLASHCARDS } from "../interactiveData.js";

const CATEGORY_COLORS = {
  "Hasła": "var(--pastel-lavender)",
  "Bezpieczeństwo": "var(--pastel-blue)",
  "Kryptografia": "var(--pastel-mint)",
  "Historia": "var(--pastel-amber)"
};

function shuffledOrder() {
  const order = FLASHCARDS.map((_, index) => index);
  for (let index = order.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [order[index], order[randomIndex]] = [order[randomIndex], order[index]];
  }
  return order;
}

export default function FlashcardsSection() {
  const [order, setOrder] = useState(shuffledOrder);
  const [position, setPosition] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const current = FLASHCARDS[order[position]];

  function move(step) {
    setPosition((currentPosition) => (currentPosition + step + order.length) % order.length);
    setFlipped(false);
  }

  function shuffle() {
    setOrder(shuffledOrder());
    setPosition(0);
    setFlipped(false);
  }

  function handleCardKeyDown(event) {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      move(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      move(1);
    }
  }

  return (
    <section id="fiszki" className="section" aria-labelledby="fiszki-tytul">
      <div className="container">
        <div className="section-head reveal">
          <span className="badge badge-red">Fiszki</span>
          <h2 id="fiszki-tytul">Fiszki: odwróć i sprawdź, co wiesz</h2>
          <p className="section-desc">Kliknij fiszkę, żeby zobaczyć odpowiedź. Kolejność jest losowa, a przyciskiem „Tasuj” możesz ją zmienić.</p>
        </div>
        <noscript><p className="info-box">Fiszki wymagają skryptów JavaScript.</p></noscript>
        <div className="flashcard-box reveal">
          <div className="flashcard-stage">
            <button
              className={`flashcard${flipped ? " flipped" : ""}`}
              id="flashcard"
              type="button"
              aria-label="Odwróć fiszkę, aby zobaczyć odpowiedź"
              onClick={() => setFlipped((isFlipped) => !isFlipped)}
              onKeyDown={handleCardKeyDown}
            >
              <span className="flashcard-inner">
                <span className="flashcard-side front">
                  <span className="flashcard-category" id="flashcardCategory" style={{ background: CATEGORY_COLORS[current.category] || "var(--pastel-pink)" }}>{current.category}</span>
                  <span className="flashcard-question" id="flashcardQuestion">{current.question}</span>
                  <span className="flashcard-hint" aria-hidden="true">Kliknij, aby odwrócić ↻</span>
                </span>
                <span className="flashcard-side back">
                  <span className="flashcard-category">Odpowiedź</span>
                  <span className="flashcard-answer" id="flashcardAnswer">{current.answer}</span>
                </span>
              </span>
            </button>
          </div>
          <div className="flashcard-panel">
            <p className="flashcard-counter" id="flashcardCounter" aria-live="polite">Fiszka {position + 1} z {order.length}</p>
            <div className="flashcard-buttons">
              <button className="btn btn-small" id="flashcardPrev" type="button" onClick={() => move(-1)}>← Poprzednia</button>
              <button className="btn btn-small" id="flashcardFlip" type="button" onClick={() => setFlipped((isFlipped) => !isFlipped)}>↻ Odwróć</button>
              <button className="btn btn-small" id="flashcardShuffle" type="button" onClick={shuffle}>Tasuj</button>
              <button className="btn btn-small" id="flashcardNext" type="button" onClick={() => move(1)}>Następna →</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
