# Site Altoria Studio / L'ÉPHÉMÈRE

Site vitrine de l'association L'ÉPHÉMÈRE (nom d'usage : Altoria Studio), en ligne sur **https://l-ephemere.eu**.

Le site est construit avec Jekyll, que GitHub Pages fait tourner tout seul et gratuitement : il n'y a rien à installer pour publier. Chaque modification envoyée sur la branche `main` est en ligne une à deux minutes plus tard.

## Modifier le site depuis l'admin

En bas de chaque page, le lien **Me connecter** ouvre l'admin (Pages CMS). On s'y connecte avec son compte GitHub membre de l'organisation `asso-lephemere`.

| Rubrique de l'admin | Ce qu'on y modifie |
|---|---|
| Soirées | Ajouter ou modifier une soirée : nom, date, lieu, affiche, texte, lien de billetterie |
| Page d'accueil | Titre, phrase manuscrite et présentation du haut de l'accueil |
| Pages | Qui sommes-nous, Partenaires, Nous soutenir, Mentions légales, Confidentialité |
| Partenaires | La liste des lieux et partenaires, avec leur logo |
| Documents publics | Les PDF affichés sur la page Transparence |
| Équipe, FAQ, Infos générales | Le bureau, les questions fréquentes, l'e-mail, le lien de don, les réseaux |

Chaque enregistrement publie le site automatiquement. Une soirée dont la date est passée bascule toute seule dans « Soirées passées » (le site est reconstruit chaque nuit).

À savoir avant d'envoyer un fichier :

- **Affiches** : format 4:5, 760 × 950 px. Une affiche exportée de Canva contient ton nom et tes identifiants Canva dans ses métadonnées : retire-les avant l'envoi.
- **Documents** : uniquement des PDF sans données personnelles (pas de signatures manuscrites, pas de noms de membres ou de donateurs). Pas de procès-verbal complet.
- **Pages** : dans le contenu Markdown, ne touche pas aux lignes entre `{% … %}` ou `{{ … }}`.

## Où se trouve quoi

| Fichier ou dossier | Contenu |
|---|---|
| `index.html` | La page d'accueil |
| `qui-sommes-nous.md`, `partenaires.md`, `nous-soutenir.md` | Pages de contenu (Markdown) |
| `evenements/`, `faq.html`, `transparence.html` | Liste des soirées, FAQ, documents publics |
| `_evenements/` | Une fiche par soirée |
| `_data/` | Textes et listes éditables : accueil, équipe, partenaires, FAQ, documents, infos générales |
| `_layouts/`, `_includes/` | Gabarits communs : en-tête, pied de page, balises SEO, données structurées |
| `assets/css/site.css` | Tout le style |
| `assets/uploads/` | Images et documents envoyés depuis l'admin |
| `llms.txt` | Résumé du site pour les IA (ChatGPT, Perplexity…) |
| `.pages.yml` | Configuration de l'admin |
| `outils/verifier-seo.mjs` | Contrôle SEO lancé à chaque publication |
| `CNAME` | Le nom de domaine. À ne pas modifier ni supprimer. |

## Référencement

- Chaque page a son titre, sa description, son adresse canonique et son image de partage.
- Des données structurées décrivent l'association (avec ses deux noms, L'ÉPHÉMÈRE et Altoria Studio), chaque soirée et la FAQ.
- Le plan du site (`sitemap.xml`) est généré automatiquement.
- À chaque publication, le workflow `Référencement` vérifie les pages, puis prévient Bing et les moteurs associés via IndexNow.

## Tester en local (facultatif)

Il faut Ruby (`brew install ruby`) puis Jekyll 3.10 :

```bash
gem install jekyll:3.10.0 jekyll-sitemap:1.4.0 kramdown-parser-gfm webrick
```

```bash
jekyll serve
```

Le site est alors sur http://localhost:4000. Pour lancer le contrôle SEO : `jekyll build && node outils/verifier-seo.mjs`.

## Publier depuis l'ordinateur

```bash
git pull
```

```bash
git add -A
```

```bash
git commit -m "Ajoute la soirée du JJ/MM"
```

```bash
git push
```

Commence toujours par `git pull` : l'admin crée lui aussi des commits.

## Règles à respecter

- **Aucun style ni script dans le HTML.** Pas d'attribut `style="…"`, pas de `<script>` écrit dans la page : la politique de sécurité du site (CSP) les bloque. Tout le style va dans `assets/css/site.css`.
- **Aucune ressource externe.** Pas de Google Fonts, de vidéo YouTube intégrée, de pixel ou de script de statistiques. Le site ne dépose aucun cookie, et la page confidentialité l'affirme. Un lien simple vers un autre site est autorisé, avec `rel="noopener noreferrer"`.
- **Aucune donnée inventée.** Une info pas encore validée ne va pas sur le site.
- **Photos de membres** : seulement avec l'accord écrit de chaque personne.
- **Dons** : le bouton « Faire un don » mène à la collecte Yapla de dons de fonctionnement. Il faut toujours garder la mention « don sans contrepartie, pas de réduction d'impôt, aucun reçu fiscal ». L'association, de droit local, n'est pas habilitée à délivrer des reçus fiscaux. Au-delà de 153 000 € de dons sur un exercice, il faudrait faire une déclaration préalable en préfecture.
- **Le dépôt est public.** Pas de mot de passe, de clé, de numéro de téléphone personnel ni d'adresse privée dans aucun fichier.

## Domaine et DNS

Le domaine `l-ephemere.eu` est géré chez IONOS. Le site utilise seulement ces enregistrements :

- 4 enregistrements `A` sur `@` : 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153 ;
- 4 enregistrements `AAAA` sur `@` : 2606:50c0:8000::153 à 2606:50c0:8003::153 ;
- `CNAME www` vers `asso-lephemere.github.io` ;
- `TXT _github-pages-challenge-asso-lephemere`, qui prouve que le domaine appartient à l'organisation GitHub.

**Ne jamais modifier** les enregistrements de la messagerie Microsoft 365 et de MailerLite : `MX`, le `TXT` SPF (`v=spf1 …`), le `TXT` `MS=…`, `autodiscover`, `enterpriseenrollment`, `enterpriseregistration`, `_dmarc`, `litesrv._domainkey`. Une erreur sur l'un d'eux peut bloquer les mails de contact@l-ephemere.eu.

Le certificat HTTPS est fourni et renouvelé automatiquement par GitHub. Si un jour il ne se renouvelle pas, va dans *Settings › Pages* du dépôt, retire le domaine, puis remets-le.

## Comptes

- Organisation GitHub : [asso-lephemere](https://github.com/asso-lephemere), dépôt [site](https://github.com/asso-lephemere/site).
- Contact : contact@l-ephemere.eu
