export default function Header({ links }) {
  return (
    <header className="header">
      <nav className="navbar container" aria-label="Główna nawigacja">
        <a className="logo" href="#start">
          <svg className="logo-shield" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M12 2 L20 5 V11 C20 16.5 16.7 20.4 12 22 C7.3 20.4 4 16.5 4 11 V5 Z" fill="currentColor" />
          </svg>
          <span className="logo-name">Cyber<b>Ciekawostki</b></span>
        </a>
        <ul className="menu" id="mainMenu">
          {links.map((link) => (
            <li key={link.href}><a href={link.href}>{link.label}</a></li>
          ))}
        </ul>
        <div className="actions">
          <button className="icon-btn" id="themeToggle" type="button" aria-pressed="false" aria-label="Włącz tryb ciemny">
            <svg className="icon icon-moon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" fill="currentColor" />
            </svg>
            <svg className="icon icon-sun" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <circle cx="12" cy="12" r="4.2" fill="currentColor" />
              <g stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M5.1 5.1l1.7 1.7M17.2 17.2l1.7 1.7M18.9 5.1l-1.7 1.7M6.8 17.2l-1.7 1.7" />
              </g>
            </svg>
          </button>
          <button className="hamburger" id="hamburger" type="button" aria-expanded="false" aria-controls="mainMenu" aria-label="Otwórz menu">
            <span className="line" aria-hidden="true"></span>
            <span className="line" aria-hidden="true"></span>
            <span className="line" aria-hidden="true"></span>
          </button>
        </div>
      </nav>
    </header>
  );
}
