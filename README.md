# Freelance Copilot

Page de vente de Freelance Copilot.

Le produit vendu est une **archive ZIP contenant un skill GPT**, dont
l'utilisation est expliquée dans le skill. Prix : **50 000 FCFA en
paiement unique**, réglé sur Chariow.

## Lancer en local

    npm install
    npm run dev        # http://localhost:3005

Node n'est pas dans le PATH sur la machine de Roméo :

    export PATH="/Users/romeomoumouniattolou/node-v20.12.2-darwin-arm64/bin:$PATH"

## Structure

    app/page.tsx     la page de vente (composant serveur, sans JavaScript client)
    app/sales.css    tout le style, préfixé .sp-page
    app/layout.tsx   métadonnées et base du document

Le lien de paiement est la constante `CHECKOUT_URL` dans `app/page.tsx`.
S'il repasse à `null`, les boutons restent affichés et animés mais
n'envoient nulle part.

## Historique

L'application de prospection (espace membre, comptes, API, intégrations
Supabase / Gmail / Resend) a été retirée le 21 décembre 2026. Tout reste
récupérable dans l'historique Git, au commit `be50e09`.
