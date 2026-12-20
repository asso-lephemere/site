# Site Altoria Studio / L'ÉPHÉMÈRE

Site vitrine de l'association L'ÉPHÉMÈRE (nom d'usage : Altoria Studio), en ligne sur **https://l-ephemere.eu**.

Le site est fait de simples fichiers HTML et CSS, sans outil à installer. Il est hébergé gratuitement par GitHub Pages : chaque modification envoyée sur la branche `main` est en ligne une à deux minutes plus tard.

## Où se trouve quoi

| Fichier | Contenu |
|---|---|
| `index.html` | La page d'accueil, avec toutes les sections |
| `mentions-legales.html` | Mentions légales |
| `confidentialite.html` | Politique de confidentialité |
| `404.html` | Page affichée quand une adresse n'existe pas |
| `assets/css/site.css` | Tout le style : couleurs, tailles, mise en page |
| `assets/js/site.js` | Le menu sur téléphone, rien d'autre |
| `assets/img/` | Logos, favicon et affiches |
| `assets/fonts/` | Polices Inter et Permanent Marker, avec leurs licences |
| `CNAME` | Le nom de domaine. À ne pas modifier ni supprimer. |

## Modifier un texte

1. Ouvre `index.html` dans un éditeur de texte (TextEdit en mode texte brut, VS Code…).
2. Cherche la phrase à changer avec Cmd+F.
3. Remplace le texte entre les balises, sans toucher aux balises elles-mêmes (`<p>`, `<h2>`…).
4. Enregistre, vérifie en local (voir plus bas), puis publie.

## Ajouter une soirée passée

Dans `index.html`, cherche `ÉVÉNEMENTS`. Chaque soirée est un bloc `<article> … </article>`.

1. Prépare l'affiche au format **4:5, en 760 × 950 px**, en JPG.
2. Retire ses métadonnées avant de la publier : une affiche exportée de Canva contient ton nom et tes identifiants Canva.
3. Dépose-la dans `assets/img/` avec un nom simple, sans accent ni espace (ex. `nom-soiree.jpg`).
4. Copie un bloc existant et adapte-le :

```html
<article class="card event">
  <img class="event__img" src="assets/img/nom-soiree.jpg" alt="Affiche de la soirée Nom de la soirée, date et lieu" width="760" height="950" loading="lazy">
  <div class="stack event__body">
    <span class="badge badge--soiree">Soirée</span>
    <h3>Nom de la soirée</h3>
    <p class="mono">JJ/MM/AAAA · Lieu</p>
  </div>
</article>
```

Badges disponibles : `badge--soiree` (orange), `badge--solidaire` (jaune), `badge--asso` (crème). Le texte `alt` décrit l'affiche pour les personnes malvoyantes : il est obligatoire.

## Annoncer le prochain événement

Dans `index.html`, cherche `PROCHAIN ÉVÉNEMENT`. Remplace tout le bloc `<article class="card stack next"> … </article>` par celui-ci, complété :

```html
<article class="card stack next" aria-labelledby="next-title">
  <p class="next__label">Prochain événement</p>
  <img class="event__img" src="assets/img/nom-affiche.jpg" alt="Affiche de …" width="760" height="950">
  <h2 id="next-title" class="next__title">Nom de la soirée</h2>
  <p class="mono muted">JJ/MM/AAAA · 23h · Lieu</p>
  <a class="btn btn--cream" href="https://lien-de-la-billetterie" rel="noopener noreferrer">Réserver ma place</a>
</article>
```

Une fois la soirée passée, ajoute-la dans les événements passés et remets ce bloc d'attente :

```html
<article class="card stack next" aria-labelledby="next-title">
  <p class="next__label">Prochain événement</p>
  <div class="ph ph--poster">bientôt annoncé</div>
  <h2 id="next-title" class="next__title">La prochaine date arrive.</h2>
  <p class="muted">Elle sera annoncée en premier sur nos réseaux.</p>
  <a class="btn btn--cream" href="https://www.instagram.com/altoria_events/" rel="noopener noreferrer">Suivre sur Instagram</a>
</article>
```

## Vérifier en local avant de publier

Dans le Terminal, depuis le dossier du site :

```bash
python3 -m http.server 8000
```

Puis ouvre http://localhost:8000 dans ton navigateur. Ctrl+C arrête le serveur.

## Publier

```bash
git add -A
```

```bash
git commit -m "Ajoute la soirée du JJ/MM"
```

```bash
git push
```

Le site est mis à jour une à deux minutes plus tard. Si rien ne change, vide le cache du navigateur (Cmd+Maj+R).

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
