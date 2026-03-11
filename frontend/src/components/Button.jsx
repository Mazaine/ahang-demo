import "./Button.css";

export default function Button({
  children,
  disabled = false,
  onClick,
  variant = "primary",
  type = "button"
}) {
  return (
    <button className={`button button--${variant}`} disabled={disabled} onClick={onClick} type={type}>
      {children}
    </button>
  );
}
