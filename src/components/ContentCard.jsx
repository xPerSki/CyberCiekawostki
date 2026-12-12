export default function ContentCard({ item }) {
  return (
    <article className="card reveal">
      <span className="card-num" aria-hidden="true">{item.number}</span>
      {item.icon && <span className="card-icon" aria-hidden="true">{item.icon}</span>}
      <h3>{item.title}</h3>
      <p>{item.content}</p>
    </article>
  );
}
