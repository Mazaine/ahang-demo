import "./ProgressBar.css";

export default function ProgressBar({ current, total }) {
  const percentage = total === 0 ? 0 : Math.min(100, Math.round((current / total) * 100));

  return (
    <div className="progress-bar">
      <div className="progress-bar__meta">
        <span>Haladas</span>
        <strong>{percentage}%</strong>
      </div>
      <div className="progress-bar__track">
        <div className="progress-bar__fill" style={{ width: `${percentage}%` }} />
      </div>
    </div>
  );
}
