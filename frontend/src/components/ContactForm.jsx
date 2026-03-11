import { useState } from "react";
import Button from "./Button";
import Card from "./Card";
import "./ContactForm.css";

const initialFormState = {
  firstName: "",
  relationType: "barát"
};

export default function ContactForm({ loading = false, onSubmit }) {
  const [form, setForm] = useState(initialFormState);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (!form.firstName.trim() || !onSubmit) {
      return;
    }

    const shouldReset = await onSubmit({
      first_name: form.firstName.trim(),
      relation_type: form.relationType,
      status: "tervezett"
    });

    if (shouldReset !== false) {
      setForm(initialFormState);
    }
  }

  return (
    <Card title="Új kapcsolat">
      <form className="contact-form" onSubmit={handleSubmit}>
        <label>
          Keresztnév
          <input
            name="firstName"
            onChange={handleChange}
            placeholder="Például Anna"
            value={form.firstName}
          />
        </label>
        <label>
          Kapcsolat típusa
          <select name="relationType" onChange={handleChange} value={form.relationType}>
            <option value="barát">Barát</option>
            <option value="család">Család</option>
            <option value="szomszéd">Szomszéd</option>
            <option value="munkatárs">Munkatárs</option>
          </select>
        </label>
        <Button disabled={loading} type="submit">
          {loading ? "Mentés..." : "Hozzáadás"}
        </Button>
      </form>
    </Card>
  );
}
