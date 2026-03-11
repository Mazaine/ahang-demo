import { Link, useLocation } from "react-router-dom";
import "./AppShell.css";

const navItems = [
  { to: "/start", label: "Start" },
  { to: "/plan", label: "Terv" },
  { to: "/contacts", label: "3 ember" },
  { to: "/messages", label: "Üzenetek" },
  { to: "/chain", label: "Lánc" },
  { to: "/dashboard", label: "Haladás" }
];

export default function AppShell({ children }) {
  const location = useLocation();

  return (
    <div className="app-shell">
      <header className="app-shell__header">
        <Link className="app-shell__brand" to="/">
          3 ember
        </Link>
        <p className="app-shell__subtitle">Egyszerű mozgósító demo</p>
      </header>
      <main className="app-shell__content">{children}</main>
      <nav className="app-shell__nav">
        {navItems.map((item) => (
          <Link
            key={item.to}
            className={location.pathname === item.to ? "is-active" : ""}
            to={item.to}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
