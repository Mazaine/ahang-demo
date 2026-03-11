import Badge from "./Badge";
import Button from "./Button";
import Card from "./Card";
import "./MessageTemplateCard.css";

export default function MessageTemplateCard({ loading = false, onUse, template }) {
  return (
    <Card title={template.title} action={<Badge>{template.channel}</Badge>}>
      <p className="message-template-card__text">{template.text}</p>
      <Button disabled={loading} onClick={() => onUse?.(template)} variant="secondary">
        {loading ? "Generálás..." : "Sablon használata"}
      </Button>
    </Card>
  );
}
