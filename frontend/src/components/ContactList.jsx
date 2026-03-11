import Badge from "./Badge";
import Card from "./Card";
import "./ContactList.css";

function statusTone(status) {
  if (status === "ígérte") {
    return "success";
  }
  if (status === "emlékeztetve") {
    return "warning";
  }
  return "neutral";
}

const statuses = ["tervezett", "emlékeztetve", "ígérte"];

export default function ContactList({ contacts, onStatusChange, updatingId }) {
  return (
    <div className="contact-list">
      {contacts.map((contact) => (
        <Card key={contact.id}>
          <div className="contact-list__item">
            <div>
              <strong>{contact.first_name}</strong>
              <p>{contact.relation_type}</p>
            </div>
            <Badge tone={statusTone(contact.status)}>{contact.status}</Badge>
          </div>
          <div className="contact-list__actions">
            {statuses.map((status) => (
              <button
                key={status}
                className={contact.status === status ? "is-selected" : ""}
                disabled={updatingId === contact.id}
                onClick={() => onStatusChange?.(contact.id, status)}
                type="button"
              >
                {status}
              </button>
            ))}
          </div>
        </Card>
      ))}
    </div>
  );
}
