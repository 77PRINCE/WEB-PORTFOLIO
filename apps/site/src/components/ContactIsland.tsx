import { useState, type FormEvent } from "react";
import type { Locale } from "@folio/contracts";

export function ContactIsland({
  locale,
  publicEmail,
  whatsappNumber,
}: {
  locale: Locale;
  publicEmail: string;
  whatsappNumber: string;
}) {
  const [name, setName] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [sentMode, setSentMode] = useState<"email" | "whatsapp" | null>(null);

  const labels =
    locale === "fr"
      ? {
          name: "Votre nom",
          subject: "Sujet (Stage, Projet, Collaboration…)",
          message: "Message",
          sendEmail: "Ouvrir dans votre messagerie",
          sendWa: "Envoyer sur WhatsApp",
          hint: "Mode P1 statique : ouvre directement votre client mail ou WhatsApp pré-rempli (l'API SES arrivera en P2/P5).",
          opened: "Client prêt avec votre message.",
        }
      : {
          name: "Your name",
          subject: "Subject (Internship, Freelance, Collaboration…)",
          message: "Message",
          sendEmail: "Open in Email Client",
          sendWa: "Send via WhatsApp",
          hint: "P1 static mode: opens your pre-filled email client or WhatsApp directly (SES API endpoint lands in P2/P5).",
          opened: "Client launched with your pre-filled message.",
        };

  const buildBody = () => {
    const header = name.trim() ? `Hi Princewill, I'm ${name.trim()}.\n\n` : "";
    return `${header}${message.trim()}`;
  };

  const onEmailSubmit = (e: FormEvent) => {
    e.preventDefault();
    const mailto = `mailto:${encodeURIComponent(publicEmail)}?subject=${encodeURIComponent(subject.trim() || "Portfolio inquiry")}&body=${encodeURIComponent(buildBody())}`;
    window.location.href = mailto;
    setSentMode("email");
  };

  const onWhatsapp = () => {
    const raw = whatsappNumber.replace(/[^0-9]/g, "");
    const digits = raw.startsWith("237") ? raw : `237${raw}`;
    const text = `${subject.trim() ? `[${subject.trim()}] ` : ""}${buildBody()}`;
    window.open(
      `https://wa.me/${digits}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer",
    );
    setSentMode("whatsapp");
  };

  const inputStyle = {
    width: "100%",
    padding: "12px 14px",
    borderRadius: "var(--radius-md)",
    border: "1px solid var(--c-border)",
    backgroundColor: "var(--c-bg)",
    color: "var(--c-fg)",
    fontFamily: "var(--font-body)",
    fontSize: "0.95rem",
  };

  return (
    <form
      onSubmit={onEmailSubmit}
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "16px",
        padding: "28px",
        borderRadius: "var(--radius-lg)",
        border: "1px solid var(--c-border)",
        backgroundColor: "var(--c-surface)",
      }}
    >
      <label style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
        <span className="t-eyebrow">{labels.name}</span>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          style={inputStyle}
        />
      </label>

      <label style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
        <span className="t-eyebrow">{labels.subject}</span>
        <input
          type="text"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          required
          style={inputStyle}
        />
      </label>

      <label style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
        <span className="t-eyebrow">{labels.message}</span>
        <textarea
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
          style={inputStyle}
        />
      </label>

      <div className="folio-hero__actions">
        <button type="submit" className="folio-btn folio-btn--primary">
          {labels.sendEmail}
        </button>
        <button type="button" onClick={onWhatsapp} className="folio-btn folio-btn--secondary">
          {labels.sendWa}
        </button>
      </div>

      <p className="t-mono-sm" style={{ margin: 0, color: "var(--c-fg-variant)" }}>
        {sentMode ? `${labels.opened} (${sentMode})` : labels.hint}
      </p>
    </form>
  );
}
