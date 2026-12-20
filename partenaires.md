---
title: Partenaires
layout: page
permalink: /partenaires/
kicker: Bars · salles · BDE · écoles
h1: Organiser une soirée étudiante avec nous
hand: votre lieu, notre soirée.
chapo: "Vous gérez un bar, une salle, un BDE ou une école à Strasbourg ? Altoria Studio, l'association L'ÉPHÉMÈRE, monte avec vous des soirées à thème pour un public étudiant."
description: "Bar, salle, BDE ou école à Strasbourg ? Organisez une soirée étudiante avec Altoria Studio (asso L'ÉPHÉMÈRE) : public étudiant et partenariat suivi."
---
## Ce qu'on vous apporte

- **Du public** : des étudiants, un soir que vous choisissez avec nous, souvent un soir creux qui se remplit.
- **Une soirée qui a une identité** : un thème, un nom, une affiche et une communication dédiée sur nos réseaux.
- **Un partenariat suivi** : un vrai interlocuteur, une convention claire et des soirées qui se répètent, plutôt qu'une simple location de salle.
- **Une structure sérieuse** : une association inscrite au registre, avec ses contrats, son assurance responsabilité civile et ses comptes tenus.

## Ils nous ont accueillis

<ul class="logos logos--page" role="list">
{%- for p in site.data.partenaires %}
  <li class="is-signed"><span>{% if p.logo != "" %}<img src="{{ p.logo }}" alt="{{ p.nom }}" loading="lazy">{% else %}{{ p.nom }}{% endif %}<small>{{ p.type }} · {{ p.ville }}</small></span></li>
{%- endfor %}
</ul>

Nos soirées passées sont présentées dans la page [Événements](/evenements/).

## Comment on travaille

1. Vous nous écrivez en présentant votre lieu, votre école ou votre association.
2. On se rencontre pour choisir une date, un thème et le format de la soirée.
3. On formalise le partenariat par écrit, puis on lance la communication.

<p><a class="btn btn--orange" href="mailto:{{ site.data.general.email }}?subject=Dossier%20partenaire">Demander le dossier partenaire</a></p>
