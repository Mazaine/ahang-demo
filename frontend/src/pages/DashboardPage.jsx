import { useEffect, useState } from "react";
import Card from "../components/Card";
import ProgressBar from "../components/ProgressBar";
import StatsCard from "../components/StatsCard";
import { ensureUserId, getDashboard } from "../services/dataProvider";
import "./Page.css";

export default function DashboardPage() {
  const [dashboard, setDashboard] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    ensureUserId()
      .then((userId) => {
        if (!userId) {
          throw new Error("Előbb indíts egy vendég sessiont a Start oldalon.");
        }

        return getDashboard(userId);
      })
      .then(setDashboard)
      .catch((requestError) => setError(requestError.message));
  }, []);

  return (
    <div className="page">
      <section className="page__hero">
        <h2>Saját haladásod</h2>
        <p>Lásd egy helyen a vállalást, a 3 kapcsolat állapotát és a mozgósítás becsült kiterjedését.</p>
      </section>

      {dashboard ? (
        <>
          <div className="page__stats">
            <StatsCard accent="accent" label="Vállalás" value={dashboard.pledge_completed ? "Kész" : "Nincs"} />
            <StatsCard label="Szavazási terv" value={dashboard.planned_vote_time || "Még nincs megadva"} />
            <StatsCard label="Emlékeztetve" value={`${dashboard.contacts_completed}/${dashboard.contacts_total}`} />
            <StatsCard label="Becsült lánc" value={`${dashboard.estimated_chain_size} fő`} />
          </div>

          <Card title="Kapcsolati haladás">
            <ProgressBar current={dashboard.contacts_completed} total={dashboard.contacts_total} />
          </Card>
        </>
      ) : null}
      {error ? <p>{error}</p> : null}
    </div>
  );
}
