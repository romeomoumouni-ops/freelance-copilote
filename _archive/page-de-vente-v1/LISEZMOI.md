# Ancienne page de vente (v1)

Copie intégrale de `app/page.tsx` telle qu'elle était avant le passage au
nouveau design sombre (gabarit Systeme.io), le 21 décembre 2026.

Dernier commit avant remplacement : 494582c

## Pour la remettre en place

    cp _archive/page-de-vente-v1/page.tsx app/page.tsx

Elle dépend de `tailwind.config.ts` (couleurs brand/royal/navy), de
`components/auth/*` et de `/founder.png`, tous conservés.

Ce dossier est exclu du typecheck et du build (`tsconfig.json` → exclude).
