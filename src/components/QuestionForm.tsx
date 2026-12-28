import { useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { saveLeadFiable as saveLead } from "@/lib/leads-fiable";

// Formulaire court de la page d'accueil : une question, un email. Il passe par
// le même circuit que le formulaire de contact (saveLead → notification au
// cabinet), avec une source dédiée pour distinguer ces demandes.

const idees = [
  "Que finance réellement mon assurance vie ?",
  "Le label ISR de mon fonds garantit-il quelque chose ?",
  "Combien me coûte mon contrat chaque année ?",
];

export function QuestionForm({ sourcePage = "Accueil : question" }: { sourcePage?: string }) {
  const [question, setQuestion] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const zone = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (question.trim().length < 5) {
      setError("Écrivez votre question avant de l'envoyer.");
      zone.current?.focus();
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Veuillez saisir une adresse email valide.");
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const res = await saveLead({
        data: {
          email,
          message: question,
          source: sourcePage,
          send_admin_notification: true,
          send_email: false,
        },
      });
      if (!res?.ok || res?.error) {
        throw new Error(res?.error || "L'enregistrement a échoué.");
      }
      setSuccess(true);
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event: "generate_lead" });
    } catch (err) {
      console.error(err);
      setError("L'envoi n'a pas abouti. Réessayez, ou appelez-nous au 01 84 16 37 91.");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div
        className="mt-8 max-w-[38rem] rounded-[1.4rem] bg-card p-6"
        style={{ boxShadow: "var(--shadow-elevated)" }}
        role="status"
      >
        <p className="font-display text-3xl">Question bien reçue.</p>
        <p className="mt-3 text-muted-foreground">
          Sébastien ou Alexandre vous répond par email sous 48 heures ouvrées, à l'adresse{" "}
          <strong className="font-semibold text-foreground">{email}</strong>.
        </p>
        <p className="mt-4">
          <Link to="/contact" className="font-semibold underline underline-offset-4">
            Vous préférez en parler de vive voix ? Choisissez un créneau
          </Link>
        </p>
      </div>
    );
  }

  return (
    <>
      <form
        onSubmit={handleSubmit}
        noValidate
        className="mt-8 flex max-w-[38rem] flex-col gap-3 rounded-[1.4rem] bg-card p-5 sm:p-6"
        style={{ boxShadow: "var(--shadow-elevated)" }}
      >
        <label htmlFor="question-accueil" className="text-sm font-semibold">
          Votre question
        </label>
        <textarea
          id="question-accueil"
          ref={zone}
          rows={3}
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          maxLength={5000}
          placeholder="Écrivez comme vous parleriez à un conseiller."
          className="champ resize-y"
        />
        <div className="flex flex-wrap gap-3">
          <label htmlFor="email-accueil" className="sr-only">
            Votre email
          </label>
          <input
            id="email-accueil"
            type="email"
            inputMode="email"
            autoComplete="email"
            autoCapitalize="none"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Votre email, pour la réponse"
            className="champ min-w-0 flex-[1_1_15rem]"
          />
          <button
            type="submit"
            disabled={loading}
            className="rounded-xl px-6 py-3.5 font-semibold transition-colors disabled:opacity-70"
            style={{ background: "var(--grenat)", color: "var(--grenat-foreground)" }}
          >
            {loading ? "Envoi en cours" : "Envoyer ma question"}
          </button>
        </div>
        {error && (
          <p className="text-sm text-destructive" role="alert">
            {error}
          </p>
        )}
        <p className="text-xs text-muted-foreground">
          Votre email sert uniquement à vous répondre.{" "}
          <Link to="/confidentialite" className="underline underline-offset-2">
            Politique de confidentialité
          </Link>
        </p>
      </form>

      <div className="mt-4 flex max-w-[38rem] flex-wrap gap-2.5">
        {idees.map((idee) => (
          <button
            key={idee}
            type="button"
            onClick={() => {
              setQuestion(idee);
              setError(null);
              zone.current?.focus();
            }}
            className="min-h-11 rounded-full border border-foreground px-4 py-2.5 text-left text-[0.95rem] transition-colors hover:bg-card"
          >
            {idee}
          </button>
        ))}
      </div>
    </>
  );
}
