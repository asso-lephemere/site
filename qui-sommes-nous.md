---
title: Qui sommes-nous
layout: page
permalink: /qui-sommes-nous/
h1: "L'ÉPHÉMÈRE, l'asso derrière Altoria Studio"
hand: même équipe, nouveau nom.
chapo: "Altoria Studio est le nom d'usage de L'ÉPHÉMÈRE, une association étudiante de Strasbourg qui organise des soirées et des événements ouverts à tous, principalement en Alsace."
description: "Qui est derrière Altoria Studio ? L'ÉPHÉMÈRE, association étudiante de Strasbourg qui organise des soirées et des événements. Histoire, but et équipe."
---
## Une association, deux noms

**L'ÉPHÉMÈRE** est le nom officiel de l'association : celui de ses statuts, de ses contrats, de ses factures et de ses comptes. **Altoria Studio** est le nom sous lequel elle organise ses soirées et anime ses réseaux sociaux. Les statuts de l'association prévoient ces noms d'usage : c'est bien la même structure, avec la même équipe.

## Pourquoi « éphémère » ?

Une soirée ne dure que quelques heures. Ce qu'on y crée, des rencontres, des souvenirs, un projet porté ensemble, dure bien plus longtemps. C'est le sens qu'on donne à notre nom, et c'est pour ça que chaque soirée a son propre univers et son propre nom.

## Ce que fait l'association

Selon ses statuts, L'ÉPHÉMÈRE a pour but de concevoir, organiser et promouvoir des événements ouverts à tous les publics, notamment aux étudiants, pour favoriser la convivialité, la créativité et le lien social. Concrètement :

- des soirées à thème, des rencontres et des animations ;
- organisées seule ou avec des établissements, des associations et des écoles ;
- principalement à Strasbourg et en Alsace.

L'association est à but non lucratif. Elle fonctionne avec une petite équipe de bénévoles, sans salarié.

## L'équipe

<ul class="team-list" role="list">
{%- for m in site.data.equipe %}
  <li class="card member"><span class="member__avatar" aria-hidden="true">{{ m.prenom | slice: 0 }}</span><div><p class="member__name">{{ m.prenom }}</p><p class="member__role">{{ m.role }}</p></div></li>
{%- endfor %}
</ul>

## Carte d'identité

- **Nom** : L'ÉPHÉMÈRE, nom d'usage Altoria Studio
- **Forme** : association de droit local d'Alsace-Moselle, à but non lucratif
- **Registre** : {{ site.data.general.registre }}, n° {{ site.data.general.amalia }}
- **SIREN** : {{ site.data.general.siren }}
- **Siège** : {{ site.data.general.siege_ville }} ({{ site.data.general.siege_cp }})
- **Contact** : [{{ site.data.general.email }}](mailto:{{ site.data.general.email }})

Les documents publics de l'association sont regroupés dans la page [Transparence](/transparence/).
