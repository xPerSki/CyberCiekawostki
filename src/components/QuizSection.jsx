import { useEffect, useState } from "react";
import { QUIZ } from "../interactiveData.js";

const QUESTION_COUNT = 5;
const CIRCLE_LENGTH = 326.7;

function shuffle(items) {
  const shuffledItems = items.slice();
  for (let index = shuffledItems.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [shuffledItems[index], shuffledItems[randomIndex]] = [shuffledItems[randomIndex], shuffledItems[index]];
  }
  return shuffledItems;
}

function getMessage(points) {
  if (points === QUESTION_COUNT) return "Świetnie, wszystkie odpowiedzi są poprawne.";
  if (points === QUESTION_COUNT - 1) return "Bardzo dobrze, zabrakło tylko jednej odpowiedzi.";
  if (points >= 3) return "Całkiem dobrze. Powtórz fiszki i spróbuj jeszcze raz.";
  if (points >= 1) return "Na początek nieźle. Zajrzyj do fiszek i spróbuj ponownie.";
  return "Tym razem się nie udało. Przejrzyj fiszki i spróbuj jeszcze raz.";
}

export default function QuizSection() {
  const [screen, setScreen] = useState("start");
  const [picked, setPicked] = useState([]);
  const [current, setCurrent] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [score, setScore] = useState(0);
  const [summary, setSummary] = useState([]);
  const [hint, setHint] = useState("Wybierz odpowiedź, żeby przejść dalej.");
  const [hintIsError, setHintIsError] = useState(false);
  const [scoreAnimated, setScoreAnimated] = useState(false);
  const question = picked.length ? QUIZ[picked[current]] : null;

  useEffect(() => {
    if (screen !== "result") return undefined;

    const frame = requestAnimationFrame(() => setScoreAnimated(true));
    return () => cancelAnimationFrame(frame);
  }, [screen]);

  function startQuiz() {
    setPicked(shuffle(QUIZ.map((_, index) => index)).slice(0, QUESTION_COUNT));
    setCurrent(0);
    setSelectedAnswer(null);
    setScore(0);
    setSummary([]);
    setHint("Wybierz odpowiedź, żeby przejść dalej.");
    setHintIsError(false);
    setScoreAnimated(false);
    setScreen("question");
  }

  function chooseAnswer(index) {
    setSelectedAnswer(index);
    setHint("Możesz jeszcze zmienić odpowiedź.");
    setHintIsError(false);
  }

  function advance() {
    if (selectedAnswer === null) {
      setHint("Najpierw zaznacz jedną odpowiedź.");
      setHintIsError(true);
      return;
    }

    const isCorrect = selectedAnswer === question.correct;
    const nextScore = score + Number(isCorrect);
    setScore(nextScore);
    setSummary((entries) => [...entries, { text: question.question, correct: isCorrect }]);

    if (current === QUESTION_COUNT - 1) {
      setScreen("result");
      return;
    }

    setCurrent((questionNumber) => questionNumber + 1);
    setSelectedAnswer(null);
    setHint("Wybierz odpowiedź, żeby przejść dalej.");
    setHintIsError(false);
  }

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
          {screen === "start" && (
            <div className="screen quiz-start">
              <h3>Sprawdź, co udało ci się zapamiętać</h3>
              <p className="quiz-desc">Quiz ma pięć losowych pytań z puli dwunastu. Przy każdym wybierasz jedną odpowiedź, a na końcu zobaczysz wynik.</p>
              <button className="btn btn-big" id="quizStart" type="button" onClick={startQuiz}>Zacznij quiz</button>
            </div>
          )}
          {screen === "question" && question && (
            <div className="screen">
              <div className="quiz-progress">
                <p className="label">Pytanie {current + 1} z {QUESTION_COUNT}</p>
                <div className="dots" aria-hidden="true">
                  {Array.from({ length: QUESTION_COUNT }, (_, index) => (
                    <span
                      className={`dot${index < current ? " done" : ""}${index === current ? " active" : ""}`}
                      key={index}
                    />
                  ))}
                </div>
              </div>
              <h3 className="quiz-question">{question.question}</h3>
              <form className="quiz-options" aria-label="Odpowiedzi do pytania" onSubmit={(event) => event.preventDefault()}>
                {question.answers.map((answer, index) => (
                  <label className="option" key={`${current}-${index}`}>
                    <input
                      type="radio"
                      name="answer"
                      value={index}
                      checked={selectedAnswer === index}
                      onChange={() => chooseAnswer(index)}
                    />
                    <span>{answer}</span>
                  </label>
                ))}
              </form>
              <div className="quiz-footer">
                <p className={`quiz-hint${hintIsError ? " error" : ""}`}>{hint}</p>
                <button className="btn" id="quizNext" type="button" disabled={selectedAnswer === null} onClick={advance}>
                  {current === QUESTION_COUNT - 1 ? "Pokaż wynik" : "Następne pytanie"}
                </button>
              </div>
            </div>
          )}
          {screen === "result" && (
            <div className="screen result-screen">
              <div className="circle-wrap">
                <svg viewBox="0 0 120 120" role="img" aria-label={`Wynik: ${score} z ${QUESTION_COUNT}`}>
                  <circle className="circle-bg" cx="60" cy="60" r="52" />
                  <circle
                    className="circle-value"
                    cx="60"
                    cy="60"
                    r="52"
                    style={{ strokeDashoffset: scoreAnimated ? CIRCLE_LENGTH * (1 - score / QUESTION_COUNT) : CIRCLE_LENGTH }}
                  />
                </svg>
                <div className="circle-text">{score}/{QUESTION_COUNT}</div>
              </div>
              <p className="result-msg">{getMessage(score)}</p>
              <ul className="summary" aria-label="Podsumowanie odpowiedzi">
                {summary.map((entry, index) => (
                  <li className={entry.correct ? "correct" : "wrong"} key={`${index}-${entry.text}`}>
                    <span className="result-mark">{entry.correct ? "Dobrze:" : "Źle:"}</span>
                    <span>{entry.text}</span>
                  </li>
                ))}
              </ul>
              <button className="btn btn-big btn-secondary" type="button" onClick={startQuiz}>Zagraj ponownie</button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
