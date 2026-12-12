export default function FaqSection({ items }) {
  return (
    <section id="faq" className="section" aria-labelledby="faq-tytul">
      <div className="container container-narrow">
        <div className="section-head reveal">
          <span className="badge badge-amber">FAQ</span>
          <h2 id="faq-tytul">Pytania, które zadaje każdy początkujący</h2>
        </div>
        <div className="accordion reveal">
          {items.map((item, index) => (
            <details className="faq-item" open={index === 0} key={item.question}>
              <summary>{item.question}</summary>
              <div className="faq-content"><p>{item.answer}</p></div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
