export default function QuizSection() {
  return (
    <section id="quiz" className="section section-alt" aria-labelledby="quiz-tytul">
      <div className="container">
        <div className="section-head reveal">
          <span className="badge badge-hero">Quiz</span>
          <h2 id="quiz-tytul">5 pytań, wynik na końcu</h2>
          <p className="section-desc">Quiz losuje pięć pytań z puli dwunastu, więc każda próba wygląda trochę inaczej. Na końcu zobaczysz wynik i podsumowanie.</p>
        </div>
        <noscript><p className="info-box">Quiz wymaga włączonego JavaScriptu.</p></noscript>
        <div className="quiz-panel reveal" id="quizPanel" aria-live="polite">
          <div className="screen quiz-start">
            <h3>Sprawdź, co udało ci się zapamiętać</h3>
            <p className="quiz-desc">Quiz ma pięć losowych pytań z puli dwunastu. Przy każdym wybierasz jedną odpowiedź, a na końcu zobaczysz wynik.</p>
            <button className="btn btn-big" id="quizStart" type="button">Zacznij quiz</button>
          </div>
        </div>
      </div>
    </section>
  );
}
