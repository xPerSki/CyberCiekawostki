export default function FlashcardsSection() {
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
            <button className="flashcard" id="flashcard" type="button" aria-label="Odwróć fiszkę, aby zobaczyć odpowiedź">
              <span className="flashcard-inner">
                <span className="flashcard-side front">
                  <span className="flashcard-category" id="flashcardCategory">—</span>
                  <span className="flashcard-question" id="flashcardQuestion">—</span>
                  <span className="flashcard-hint" aria-hidden="true">Kliknij, aby odwrócić ↻</span>
                </span>
                <span className="flashcard-side back">
                  <span className="flashcard-category">Odpowiedź</span>
                  <span className="flashcard-answer" id="flashcardAnswer">—</span>
                </span>
              </span>
            </button>
          </div>
          <div className="flashcard-panel">
            <p className="flashcard-counter" id="flashcardCounter" aria-live="polite">Fiszka 1 z 12</p>
            <div className="flashcard-buttons">
              <button className="btn btn-small" id="flashcardPrev" type="button">← Poprzednia</button>
              <button className="btn btn-small" id="flashcardFlip" type="button">↻ Odwróć</button>
              <button className="btn btn-small" id="flashcardShuffle" type="button">Tasuj</button>
              <button className="btn btn-small" id="flashcardNext" type="button">Następna →</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
