import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

export function CTA({
  eyebrow = "Prochaine étape",
  title = "Parlons de ce que votre épargne finance",
  text = "Un premier échange de 30 minutes, sans engagement, pour faire le point sur votre situation, vos objectifs et vos exigences. Vous repartez avec des pistes et la liste de ce qu'il reste à vérifier.",
}: {
  eyebrow?: string;
  title?: string;
  text?: string;
}) {
  return (
    <section className="section">
      <div className="container-prose">
        <div className="panneau-encre flex flex-wrap items-center gap-x-14 gap-y-8">
          <div className="min-w-0 flex-[6_1_24rem]">
            {eyebrow && (
              <p className="eyebrow mb-3" style={{ color: "var(--grenat-clair)" }}>
                {eyebrow}
              </p>
            )}
            <h2 className="display-2 max-w-2xl">{title}</h2>
            <p
              className="mt-5 max-w-2xl text-lg leading-relaxed"
              style={{ color: "color-mix(in oklch, white 84%, transparent)" }}
            >
              {text}
            </p>
          </div>
          <div className="flex min-w-0 flex-[3_1_15rem] flex-col items-start gap-3">
            <Link
              to="/contact"
              className="btn-primary"
              style={{ background: "var(--card)", color: "var(--ink)" }}
            >
              Choisir un créneau <ArrowRight size={16} />
            </Link>
            <a href="tel:+33184163791" className="py-2 font-medium underline underline-offset-4">
              ou appelez le 01 84 16 37 91
            </a>
            <Link to="/questions" className="py-1 text-sm underline underline-offset-4">
              Lire nos réponses aux questions fréquentes
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
