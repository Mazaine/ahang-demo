import "./StatsCard.css";

export default function StatsCard({ label, value, accent }) {
  return (
    <div className={`stats-card stats-card--${accent || "default"}`}>
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}
