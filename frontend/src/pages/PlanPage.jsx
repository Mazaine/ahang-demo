import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/Button";
import Card from "../components/Card";
import { createPlan, ensureUserId, getPlanMe } from "../services/dataProvider";
import "./Page.css";

export default function PlanPage() {
  const navigate = useNavigate();
  const [plannedVoteTime, setPlannedVoteTime] = useState("Vasárnap 10:00");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    ensureUserId()
      .then((userId) => {
        if (!userId) {
          return null;
        }
        return getPlanMe(userId);
      })
      .then((plan) => {
        if (plan?.planned_vote_time) {
          setPlannedVoteTime(plan.planned_vote_time);
        }
      })
      .catch(() => {});
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    const userId = await ensureUserId();

    if (!userId) {
      setError("Előbb indíts egy vendég sessiont a Start oldalon.");
      return;
    }

    setError("");
    setLoading(true);

    try {
      await createPlan({
        user_id: Number(userId),
        planned_vote_time: plannedVoteTime,
        pledge_completed: true
      });
      navigate("/contacts");
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="page">
      <section className="page__hero">
        <h2>Mikor mész szavazni?</h2>
        <p>Az MVP-ben egy egyszerű tervkártyát használunk, hogy legyen konkrét időpontod.</p>
      </section>

      <Card title="Szavazási terv">
        <form className="contact-form" onSubmit={handleSubmit}>
          <label>
            Tervezett időpont
            <input
              onChange={(event) => setPlannedVoteTime(event.target.value)}
              type="text"
              value={plannedVoteTime}
            />
          </label>
          <Button disabled={loading} type="submit">
            {loading ? "Mentés..." : "Terv mentése"}
          </Button>
        </form>
        {error ? <p>{error}</p> : null}
      </Card>
    </div>
  );
}
