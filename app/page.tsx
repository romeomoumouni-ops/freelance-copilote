"use client";

/* ============================================================
   Page de vente Freelance Copilot.
   Design repris du gabarit Systeme.io (sombre, bleu, Inter).

   IMPORTANT — ce qui est vendu ici est le LIVRABLE CHARIOW :
   une archive ZIP contenant un skill GPT, dont l'utilisation est
   expliquée dans le skill. Ce n'est PAS l'application Next.js.
   Donc aucune promesse de relances automatiques, de connexion
   Gmail ni d'envoi réel sur cette page : rien de cela n'a été
   démontré pour ce livrable, et l'autonomie avec Skydive reste
   à valider en conditions réelles.

   L'ancienne page claire est conservée dans
   _archive/page-de-vente-v1/ et reste restaurable en une commande.
   ============================================================ */

import { useEffect, useState } from "react";
import { Inter } from "next/font/google";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/auth/AuthProvider";
import AuthModal, { type AuthView } from "@/components/auth/AuthModal";
import "./sales.css";

const inter = Inter({ subsets: ["latin"], weight: ["400", "600", "700", "800"], variable: "--font-inter" });

const PRIX = "50 000 FCFA";

/* Lien de paiement Chariow fourni par Roméo le 21 décembre 2026.
   Les deux boutons d'achat pointent dessus. S'il repasse à null, ils
   restent affichés et animés mais n'envoient nulle part. */
const CHECKOUT_URL: string | null = "https://romeomoumouni.mychariow.shop/prd_eizpohxt/checkout";

/* Boucle du bandeau.
   Deux conditions, pas une seule :
   1. le décalage doit valoir EXACTEMENT une séquence, sinon la jointure saute ;
   2. ce qui reste après ce décalage doit encore couvrir tout l'écran,
      sinon un vide apparaît à droite en fin de cycle.
   Avec 8 copies, le décalage vaut 1/8 de la piste (voir --shift dans
   sales.css) et il reste 7 séquences devant l'écran : large même en 4K. */
const MARQUEE_COPIES = 8;
const STRIP = "PROSPECTION ✦ SUIVI ✦ CRÉATION DE SITES ✦ HÉBERGEMENT ✦ ";
const BIGLINE = "MOINS DE FRAGMENTATION · PLUS DE CLARTÉ · ";

function StripSequence() {
  return (
    <span>
      {STRIP.split("✦").map((mot, i, tab) => (
        <span key={i}>
          {mot}
          {i < tab.length - 1 ? <b>✦</b> : null}
        </span>
      ))}
    </span>
  );
}

/** Bouton d'achat animé. Sans lien de paiement, il reste présent et
    explique franchement ce qui manque, plutôt que de pointer dans le vide. */
function BuyButton({ libelle }: { libelle: string }) {
  if (CHECKOUT_URL) {
    return (
      <span className="buy">
        <a className="btn btn-buy" href={CHECKOUT_URL}>
          {libelle}
          <span className="btn-price">Paiement unique de {PRIX}</span>
        </a>
        <span className="buy-note">
          Vous êtes redirigé vers <b>Chariow</b> pour régler en une fois.
        </span>
      </span>
    );
  }
  return (
    <span className="buy">
      <button type="button" className="btn btn-buy" disabled aria-disabled="true">
        {libelle}
        <span className="btn-price">Paiement unique de {PRIX}</span>
      </button>
      <span className="buy-note">
        <b>Le lien de paiement arrive.</b> Le règlement se fera en une fois, sans abonnement.
      </span>
    </span>
  );
}

export default function PageDeVente() {
  const [authView, setAuthView] = useState<AuthView | null>(null);
  const { user } = useAuth();
  const router = useRouter();

  /* Filet de sécurité conservé de l'ancienne page : si la session arrive
     par les jetons du lien de confirmation, on file dans l'espace membre. */
  useEffect(() => {
    if (user && window.location.hash.includes("access_token")) {
      router.replace("/dashboard");
    }
  }, [user, router]);

  const ouvrirConnexion = () => (user ? router.push("/dashboard") : setAuthView("login"));

  return (
    <main className={`sp-page ${inter.variable}`}>
      <div className="wrap">
        <nav className="nav" aria-label="Navigation principale">
          <a className="logo" href="#accueil">
            FREELANCE<b> COPILOT</b>
          </a>
          <div className="links">
            <a href="#vision">La vision</a>
            <a href="#parcours">Le parcours</a>
            <a href="#offre">L&apos;offre</a>
          </div>
          <div className="nav-actions">
            <button type="button" className="btn ghost small" onClick={ouvrirConnexion}>
              {user ? "Mon espace" : "Connexion"}
            </button>
            <a className="btn small nav-cta" href="#offre">
              Découvrir →
            </a>
          </div>
        </nav>
      </div>

      {/* ---------------- héro ---------------- */}
      <section className="hero" id="accueil">
        <div className="wrap">
          <span className="kicker">Le freelance IA, repensé</span>
          <h1>
            Votre activité avance.
            <br />
            Freelance Copilot garde le cap.
          </h1>
          <p className="lead">
            De la prospection à la création de sites, imaginez un parcours plus clair pour faire
            avancer votre activité freelance.
          </p>
          <div className="actions">
            <a className="btn" href="#parcours">
              Découvrir le parcours →
            </a>
            <a className="btn ghost" href="#vision">
              Explorer la vision
            </a>
          </div>
        </div>
      </section>

      <div className="strip" aria-hidden="true">
        <div className="marquee">
          {Array.from({ length: MARQUEE_COPIES }, (_, i) => (
            <StripSequence key={i} />
          ))}
        </div>
      </div>

      {/* ---------------- vision ---------------- */}
      <section className="section" id="vision">
        <div className="wrap reveal">
          <span className="kicker">Une nouvelle façon d&apos;avancer</span>
          <div className="statement">
            Prospecter. Suivre. Créer.
            <br />
            <span>Un même cap pour votre activité.</span>
          </div>
          <p>
            Freelance Copilot réunit une vision simple : relier les étapes qui font vivre une
            activité freelance, sans perdre le fil entre les idées, les contacts et les projets web.
          </p>
        </div>
      </section>

      <div className="rule" />

      {/* ---------------- parcours ---------------- */}
      <section className="section" id="parcours">
        <div className="wrap">
          <div className="reveal">
            <span className="kicker">Un parcours, plusieurs étapes</span>
            <h2>
              De l&apos;opportunité
              <br />
              au projet web.
            </h2>
            <p>
              Une approche pensée pour accompagner le chemin, de la recherche de contacts
              jusqu&apos;à la présence en ligne.
            </p>
          </div>
          <div className="grid">
            <article className="card wide reveal">
              <div className="icon">01</div>
              <h3>Prospection ciblée</h3>
              <p>
                Identifier des opportunités et préparer une démarche de contact cohérente avec votre
                activité.
              </p>
            </article>
            <article className="card reveal">
              <div className="icon">02</div>
              <h3>Suivi des échanges</h3>
              <p>
                Garder le fil des contacts et des prochaines étapes, pour donner une suite à chaque
                opportunité.
              </p>
            </article>
            <article className="card reveal">
              <div className="icon">03</div>
              <h3>Création de sites</h3>
              <p>Avancer d&apos;une idée vers une présence web adaptée au projet.</p>
            </article>
            <article className="card reveal">
              <div className="icon">04</div>
              <h3>Hébergement</h3>
              <p>Penser la mise en ligne comme une étape du parcours, pas comme une tâche oubliée.</p>
            </article>
            <article className="card reveal">
              <div className="icon">05</div>
              <h3>Vous gardez la main</h3>
              <p>
                Une vision du travail assisté par l&apos;IA où les décisions et les validations
                restent au centre.
              </p>
            </article>
          </div>
        </div>
      </section>

      <div className="bigline" aria-hidden="true">
        <div className="marquee">
          {Array.from({ length: MARQUEE_COPIES }, (_, i) => (
            <span key={i}>{BIGLINE}</span>
          ))}
        </div>
      </div>

      {/* ---------------- offre ---------------- */}
      <section className="section" id="offre">
        <div className="wrap">
          <div className="offer reveal">
            <div>
              <span className="kicker">Freelance Copilot</span>
              <h2>
                Un cap pour
                <br />
                votre activité.
              </h2>
              <p>
                Freelance Copilot est une première version qui explore comment réunir les moments
                clés du travail freelance dans un parcours assisté par l&apos;IA.
              </p>
              <p>
                La démo et les tests locaux ne constituent pas une validation de l&apos;autonomie
                complète : les flux avec Skydive restent à vérifier en conditions réelles.
              </p>
              <div className="price">
                <b>{PRIX}</b>
                <i>Paiement unique</i>
              </div>
              <p>Pas d&apos;abonnement, pas de prélèvement mensuel.</p>
              <BuyButton libelle="Obtenir Freelance Copilot" />
            </div>
            <div>
              <span className="kicker">Ce que vous recevez</span>
              <ul className="list">
                <li>Une archive ZIP à télécharger</li>
                <li>Un skill GPT contenu dans l&apos;archive</li>
                <li>Son utilisation, expliquée dans le skill</li>
              </ul>
              <p>
                <b>La vision du parcours :</b> prospection et opportunités, suivi des contacts,
                création de sites, préparation à l&apos;hébergement, décisions et validations
                humaines.
              </p>
              <p>
                Ces étapes décrivent l&apos;intention du parcours. Elles ne sont pas présentées comme
                des automatismes garantis dans cette version.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- questions ---------------- */}
      <section className="section" id="questions">
        <div className="wrap">
          <span className="kicker">Questions fréquentes</span>
          <h2>Pour y voir plus clair.</h2>
          <details>
            <summary>Qu&apos;est-ce que Freelance Copilot ?</summary>
            <p>
              Une première version autour d&apos;un parcours freelance assisté par l&apos;IA, de la
              prospection aux projets web.
            </p>
          </details>
          <details>
            <summary>Qu&apos;est-ce que je reçois exactement après le paiement ?</summary>
            <p>
              Une archive ZIP contenant un skill GPT. La façon de l&apos;utiliser est expliquée dans
              le skill lui-même.
            </p>
          </details>
          <details>
            <summary>Le skill fonctionne-t-il déjà en complète autonomie ?</summary>
            <p>
              L&apos;autonomie avec Skydive doit encore être validée en conditions réelles. La démo
              et les tests locaux ne garantissent pas ce fonctionnement.
            </p>
          </details>
          <details>
            <summary>Les messages et les sites sont-ils envoyés automatiquement ?</summary>
            <p>
              Aucun envoi réel n&apos;a été démontré et aucun site n&apos;a été publié dans les tests
              présentés. Les modalités d&apos;utilisation restent à définir.
            </p>
          </details>
          <details>
            <summary>Comment se passe le paiement ?</summary>
            <p>
              {PRIX} en une seule fois, sans abonnement. Le règlement se fait sur Chariow, depuis les
              boutons de cette page.
            </p>
          </details>
        </div>
      </section>

      {/* ---------------- fin ---------------- */}
      <section className="final">
        <div className="wrap">
          <span className="kicker">Prêt à explorer la vision ?</span>
          <h2>
            Donnez un cap
            <br />
            à vos projets.
          </h2>
          <p>Un paiement unique de {PRIX}, et l&apos;archive est à vous.</p>
          <BuyButton libelle="Je prends Freelance Copilot" />
          <div className="end">FREELANCE COPILOT · Une première version à découvrir</div>
        </div>
      </section>

      <AuthModal open={authView !== null} view={authView ?? "login"} onClose={() => setAuthView(null)} />
    </main>
  );
}
