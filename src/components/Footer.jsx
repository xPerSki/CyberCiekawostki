export default function Footer({ sectionLinks, learningLinks, year }) {
  return (
    <footer id="stopka" className="footer">
      <div className="container">
        <h2 className="sr-only">Informacje o projekcie i przydatne linki</h2>
        <div className="footer-grid">
          <div>
            <h3 className="footer-title">CyberCiekawostki</h3>
            <p className="footer-desc">Strona o cyberbezpieczeństwie i kryptografii. Treści mają charakter edukacyjny i nie zastępują profesjonalnej porady dotyczącej bezpieczeństwa.</p>
          </div>
          <nav aria-label="Nawigacja w stopce">
            <h3 className="footer-title">Sekcje</h3>
            <ul className="footer-list">
              {sectionLinks.map((link) => (
                <li key={link.href}><a href={link.href}>{link.label}</a></li>
              ))}
            </ul>
          </nav>
          <div>
            <h3 className="footer-title">Nauka</h3>
            <ul className="footer-list">
              {learningLinks.map((link) => (
                <li key={link.href}><a href={link.href} target="_blank" rel="noopener noreferrer">{link.label}</a></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© <span id="year">{year}</span> CyberCiekawostki</p>
          <p>Kacper Kowalski</p>
        </div>
      </div>
    </footer>
  );
}
