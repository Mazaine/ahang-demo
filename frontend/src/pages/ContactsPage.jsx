import { useEffect, useState } from "react";
import ContactForm from "../components/ContactForm";
import ContactList from "../components/ContactList";
import { createContact, ensureUserId, getContacts, updateContact } from "../services/dataProvider";
import "./Page.css";

export default function ContactsPage() {
  const [contacts, setContacts] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [updatingId, setUpdatingId] = useState(null);

  async function loadContacts() {
    const userId = await ensureUserId();
    if (!userId) {
      setError("Előbb indíts egy vendég sessiont a Start oldalon.");
      return;
    }

    try {
      const data = await getContacts(userId);
      setContacts(data);
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  useEffect(() => {
    loadContacts();
  }, []);

  async function handleCreateContact(payload) {
    const userId = await ensureUserId();
    if (!userId) {
      setError("Előbb indíts egy vendég sessiont a Start oldalon.");
      return false;
    }

    setError("");
    setLoading(true);

    try {
      const createdContact = await createContact({
        ...payload,
        user_id: Number(userId)
      });
      setContacts((current) => [...current, createdContact]);
      return true;
    } catch (requestError) {
      setError(requestError.message);
      return false;
    } finally {
      setLoading(false);
    }
  }

  async function handleStatusChange(contactId, status) {
    setError("");
    setUpdatingId(contactId);

    try {
      const updatedContact = await updateContact(contactId, { status });
      setContacts((current) =>
        current.map((contact) => (contact.id === contactId ? updatedContact : contact))
      );
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setUpdatingId(null);
    }
  }

  return (
    <div className="page">
      <section className="page__hero">
        <h2>Válassz 3 embert</h2>
        <p>Írd össze azt a három embert, akiket a legnagyobb eséllyel érsz el gyorsan és személyesen.</p>
      </section>
      <ContactForm loading={loading} onSubmit={handleCreateContact} />
      {error ? <p>{error}</p> : null}
      <ContactList contacts={contacts} onStatusChange={handleStatusChange} updatingId={updatingId} />
    </div>
  );
}
