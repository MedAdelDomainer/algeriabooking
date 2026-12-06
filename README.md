# algeriabooking.com — Astro + GitHub Pages

Site statique trilingue (FR / EN / AR), conçu d'abord pour le SEO et monétisé avec TravelPayouts.

## Mise en ligne (même méthode que DomainForSale.biz)
1. Crée le dépôt GitHub `algeriabooking` (compte MedAdelDomainer) et envoie-y tout le contenu de ce dossier.
2. Dans Settings > Pages, choisis Source = **GitHub Actions**, puis Custom domain = `www.algeriabooking.com` et active Enforce HTTPS.
3. Dans Settings > Secrets and variables > Actions, crée le secret **`TP_API_TOKEN`** avec ton token API TravelPayouts (Profil > API token).
4. DNS chez ton registrar : `www` en CNAME vers `medadeldomainer.github.io`, et l'apex (`@`) en A vers 185.199.108.153, 185.199.109.153, 185.199.110.153 et 185.199.111.153.
5. Search Console : soumets `https://www.algeriabooking.com/sitemap-index.xml`.

## À régler dans `src/data/affiliates.ts`
| Champ | Rôle |
|---|---|
| `TP.trs` | ID du **projet** algeriabooking.com dans TravelPayouts |
| `PROGRAMS.*.active` | `true` uniquement pour les programmes acceptés dans ton compte |
| `PROGRAMS.*.override` | lien affilié collé depuis TravelPayouts, si tu veux forcer un lien précis |
| `PROGRAMS.booking.override` | ton lien Booking.com (programme direct, hors TP) |
| `DRIVE_SNIPPET` | code d'installation de Travelpayouts Drive |
| `WEB3FORMS_KEY` | clé du formulaire de contact |
| `GSC_VERIFICATION` | balise Google Search Console |

## Comment les liens deviennent affiliés
1. **Aviasales** : construit directement au format `tp.media/r?marker=…&trs=…&p=4114&u=…`. Le formulaire de recherche génère l'URL `/search/{ORIG}{JJMM}{DEST}{JJMM}{pax}` avec une SubID par page, pour savoir quelle page vend.
2. **Autres marques** : au build, `scripts/tp-links.mjs` repère tous les liens vers les marques (y compris ceux écrits dans les articles Markdown), ajoute `rel="sponsored nofollow"` et les convertit via l'API Partner Links.
3. **Drive** : filet de sécurité qui convertit en direct ce qui resterait et ajoute ses propres outils.

## Ajouter un article
Crée `src/content/blog/fr/mon-slug.md` (même format que les autres). Le champ `tkey` relie les traductions (`en/`, `ar/`) et `programs` choisit les boutons partenaires affichés en bas de l'article. Pousse sur `main` : le site se reconstruit tout seul.

## Anciennes URL
`src/data/redirects.mjs` redirige les URL de l'ancien site Atoms. Les lignes « lot 2 » sont à retirer au fur et à mesure que les articles réécrits sont publiés à leur URL d'origine.
