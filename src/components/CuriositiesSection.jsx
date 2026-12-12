import ContentCard from "./ContentCard.jsx";

export default function CuriositiesSection({ items }) {
  return (
    <section id="ciekawostki" className="section" aria-labelledby="ciekawostki-tytul">
      <div className="container">
        <div className="section-head reveal">
          <span className="badge">Ciekawostki</span>
          <h2 id="ciekawostki-tytul">Ciekawostki ze świata cyberbezpieczeństwa</h2>
          <p className="section-desc">Krótko o tym, jak działają oszuści i hakerzy, oraz o prawdziwych atakach z przeszłości.</p>
        </div>
        <div className="grid">
          {items.map((item) => <ContentCard item={item} key={item.number} />)}
        </div>
      </div>
    </section>
  );
}
