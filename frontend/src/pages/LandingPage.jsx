import { Link } from "react-router-dom";
import Button from "../components/Button";
import Card from "../components/Card";
import "./Page.css";

export default function LandingPage() {
  return (
    <div className="page">
      <section className="page__hero">
        <h1>Vállald, hogy elmész szavazni. Mozgósíts még 3 embert.</h1>
        <p>
          A 3 ember egy egyszerű mobilos demo, amely végigvezet a saját vállaláson,
          a kapcsolatok emlékeztetésén és a haladás követésén.
        </p>
        <Link to="/start">
          <Button>Kezdés</Button>
        </Link>
      </section>

      <Card title="Hogyan működik?">
        <p>1. Vállalod a részvételt. 2. Kiválasztasz 3 embert. 3. Küldesz nekik üzenetet. 4. Látod a lánc hatását.</p>
      </Card>
    </div>
  );
}
