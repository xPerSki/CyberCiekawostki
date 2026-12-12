export default function Hero({ stats }) {
  const assetBase = import.meta.env.BASE_URL;

  return (
    <section id="start" className="hero" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div className="hero-content">
          <p className="badge badge-hero">Bez uprzedniej wiedzy</p>
          <h1 id="hero-title">Ciekawostki o <span className="highlight">cyberbezpieczeństwie</span> i kryptografii</h1>
          <p className="hero-desc">Krótkie historie o hakerach, szyfrach i zabezpieczeniach. Do tego fiszki, quiz i odpowiedzi na najczęstsze pytania. Wystarczy chwila, żeby czegoś się dowiedzieć.</p>
          <div className="hero-buttons">
            <a className="btn" href="#fiszki">Zobacz fiszki</a>
            <a className="btn btn-secondary" href="#quiz">Zrób quiz</a>
          </div>
          <div className="stats">
            {stats.map((stat) => (
              <div className="stat" key={stat.label}>
                <span className="number">{stat.number}</span>
                <span className="desc">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="hero-image">
          <img src={`${assetBase}images/hero.svg`} alt="Tarcza z kłódką" width="440" height="440" />
        </div>
      </div>
    </section>
  );
}
