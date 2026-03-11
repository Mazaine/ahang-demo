import "./Card.css";

export default function Card({ children, title, action }) {
  return (
    <section className="card">
      {(title || action) && (
        <div className="card__header">
          {title ? <h2>{title}</h2> : <span />}
          {action}
        </div>
      )}
      {children}
    </section>
  );
}
