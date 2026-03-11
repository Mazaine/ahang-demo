import { useEffect, useState } from "react";
import ChainTree from "../components/ChainTree";
import { ensureUserId, getContacts, getDashboard } from "../services/dataProvider";
import "./Page.css";

export default function ChainPage() {
  const [tree, setTree] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    ensureUserId()
      .then((userId) => {
        if (!userId) {
          throw new Error("Előbb indíts egy vendég sessiont a Start oldalon.");
        }

        return Promise.all([getContacts(userId), getDashboard(userId)]);
      })
      .then(([contacts, dashboard]) => {
        const spreadPerContact = Math.max(
          1,
          Math.floor(dashboard.estimated_chain_size / Math.max(1, contacts.length))
        );

        setTree([
          {
            id: "root",
            label: "Te",
            children: contacts.map((contact) => ({
              id: `contact-${contact.id}`,
              label: contact.first_name,
              children: [
                {
                  id: `contact-${contact.id}-chain`,
                  label: `${spreadPerContact} további fő`
                }
              ]
            }))
          }
        ]);
      })
      .catch((requestError) => setError(requestError.message));
  }, []);

  return (
    <div className="page">
      <section className="page__hero">
        <h2>Lánchatás</h2>
        <p>Az app egyik fő üzenete, hogy a te 3 emberedből további kapcsolatok születhetnek.</p>
      </section>
      {tree.length > 0 ? <ChainTree tree={tree} /> : null}
      {error ? <p>{error}</p> : null}
    </div>
  );
}
