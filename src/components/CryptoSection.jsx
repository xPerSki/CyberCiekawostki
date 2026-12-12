import ContentCard from "./ContentCard.jsx";

export default function CryptoSection({ items }) {
  const assetBase = import.meta.env.BASE_URL;

  return (
    <section id="kryptografia" className="section section-alt" aria-labelledby="kryptografia-tytul">
      <div className="container">
        <div className="crypto-intro reveal">
          <div>
            <span className="badge badge-mint">Kryptografia</span>
            <h2 id="kryptografia-tytul">Szyfry mają ponad 2000 lat</h2>
            <p className="section-desc">Kryptografia zajmuje się ukrywaniem treści wiadomości, od listów wojennych po dzisiejsze zakupy w internecie. Oto kilka ciekawych momentów z jej historii:</p>
          </div>
          <img src={`${assetBase}images/szyfry.svg`} alt="Szyfr Cezara" width="440" height="314" className="reveal" />
        </div>
        <div className="grid">
          {items.map((item) => <ContentCard item={item} key={item.number} />)}
        </div>
      </div>
    </section>
  );
}
