import { useEffect, useState } from "react";
import MessageTemplateCard from "../components/MessageTemplateCard";
import {
  ensureUserId,
  generateMessage,
  getContacts,
  getMessageTemplates
} from "../services/dataProvider";
import "./Page.css";

export default function MessagesPage() {
  const [contacts, setContacts] = useState([]);
  const [templates, setTemplates] = useState([]);
  const [selectedContactId, setSelectedContactId] = useState("");
  const [generated, setGenerated] = useState(null);
  const [error, setError] = useState("");
  const [loadingTemplateId, setLoadingTemplateId] = useState(null);

  useEffect(() => {
    ensureUserId()
      .then((userId) => {
        if (!userId) {
          throw new Error("Előbb indíts egy vendég sessiont a Start oldalon.");
        }

        return Promise.all([getContacts(userId), getMessageTemplates()]);
      })
      .then(([contactsData, templateData]) => {
        setContacts(contactsData);
        setTemplates(templateData);
        if (contactsData[0]) {
          setSelectedContactId(String(contactsData[0].id));
        }
      })
      .catch((requestError) => setError(requestError.message));
  }, []);

  const selectedContact = contacts.find((contact) => String(contact.id) === selectedContactId);

  async function handleUseTemplate(template) {
    const userId = await ensureUserId();
    if (!userId) {
      setError("Előbb indíts egy vendég sessiont a Start oldalon.");
      return;
    }

    if (!selectedContact) {
      setError("Adj hozzá legalább egy kapcsolatot az üzenet generálásához.");
      return;
    }

    setError("");
    setLoadingTemplateId(template.id);

    try {
      const response = await generateMessage({
        user_id: Number(userId),
        contact_name: selectedContact.first_name,
        relation_type: selectedContact.relation_type,
        channel: template.channel,
        tone: "barátságos"
      });
      setGenerated(response);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoadingTemplateId(null);
    }
  }

  return (
    <div className="page">
      <section className="page__hero">
        <h2>Üzenetsablonok</h2>
        <p>Válassz egy rövid, személyes üzenetet és küldd el gyorsan a kapcsolataidnak.</p>
        <label>
          Címzett kapcsolat
          <select onChange={(event) => setSelectedContactId(event.target.value)} value={selectedContactId}>
            <option value="">Válassz kapcsolatot</option>
            {contacts.map((contact) => (
              <option key={contact.id} value={contact.id}>
                {contact.first_name} ({contact.relation_type})
              </option>
            ))}
          </select>
        </label>
      </section>
      <div className="page__grid">
        {templates.map((template) => (
          <MessageTemplateCard
            key={template.id}
            loading={loadingTemplateId === template.id}
            onUse={handleUseTemplate}
            template={template}
          />
        ))}
      </div>
      {generated ? (
        <section className="page__hero">
          <h2>Generált üzenet</h2>
          <p>{generated.message}</p>
        </section>
      ) : null}
      {error ? <p>{error}</p> : null}
    </div>
  );
}
