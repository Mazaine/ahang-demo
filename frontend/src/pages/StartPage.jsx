import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Badge from "../components/Badge";
import Button from "../components/Button";
import Card from "../components/Card";
import { createGuestSession, getSessionMe } from "../services/api";
import "./Page.css";

export default function StartPage() {
  const navigate = useNavigate();
  const [nickname, setNickname] = useState("");
  const [currentUser, setCurrentUser] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const storedUserId = localStorage.getItem("userId");
    if (!storedUserId) {
      return;
    }

    getSessionMe(storedUserId)
      .then(setCurrentUser)
      .catch(() => {
        localStorage.removeItem("userId");
      });
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const user = await createGuestSession({ nickname: nickname.trim() || "Vendég" });
      localStorage.setItem("userId", user.id);
      setCurrentUser(user);
      navigate("/plan");
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="page">
      <section className="page__hero">
        <Badge tone="success">Aktív vállalás</Badge>
        <h2>Elmegyek szavazni</h2>
        <p>Az első lépés egy személyes vállalás. Ettől indul a mozgósítás.</p>
        <form className="contact-form" onSubmit={handleSubmit}>
          <label>
            Becenév
            <input
              onChange={(event) => setNickname(event.target.value)}
              placeholder="Például: Eszti"
              value={nickname}
            />
          </label>
          <Button disabled={loading} type="submit">
            {loading ? "Létrehozás..." : "Vendég session indítása"}
          </Button>
        </form>
        {currentUser ? (
          <p>Aktív session: <strong>{currentUser.nickname}</strong></p>
        ) : null}
        {error ? <p>{error}</p> : null}
      </section>

      <Card title="Miért fontos?">
        <p>A saját döntésed hitelesebbé teszi az emlékeztetést. A demo ezt a gyors folyamatot mutatja meg.</p>
        <Link to="/plan">
          <Button variant="secondary">Tovább a tervhez</Button>
        </Link>
      </Card>
    </div>
  );
}
