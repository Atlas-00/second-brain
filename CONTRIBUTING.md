# CONTRIBUTING — Second Brain

On est deux sur ce projet. L'objectif est d'avancer sans se marcher dessus : des petites pull requests, relues par l'autre, et un `main` qui marche toujours.

## 0. Démarrer

Suis la section "Démarrer en local" du README. En résumé :

- Tu as ton propre projet Supabase de développement (voir section 6). On ne partage pas le projet de dev.
- Tu as ton propre `.env.local`, créé à partir de `.env.example`. Il n'est jamais commité.
- Tu ne demandes ni ne partages jamais `SUPABASE_SERVICE_ROLE_KEY`.

Avant de coder, lance `pnpm lint && pnpm typecheck && pnpm test && pnpm build`. Si ça échoue sur `main` avant que tu aies touché quoi que ce soit, préviens l'autre.

## 1. Qui touche à quoi

Pour limiter les conflits, on se répartit les fichiers à l'avance. À ajuster ensemble.

- **Style et interface** : `app/globals.css`, `components/ui/`, la mise en page et le style des composants.
- **Logique et données** : `lib/`, `supabase/`, `proxy.ts`, les Server Actions, les Route Handlers, la configuration.

Si tu dois modifier un fichier de l'autre zone, ou un fichier partagé comme `package.json`, tu le dis avant de commencer.

## 2. Branches

On crée une branche par sujet, depuis un `main` à jour :

- `feat/nom-du-truc` : nouvelle fonctionnalité
- `fix/nom-du-bug` : correction de bug
- `chore/nom-du-truc` : ménage, docs, config, dépendances

Exemples : `feat/page-accueil`, `fix/login-mobile`, `chore/maj-deps`

Pas de commit direct sur `main` (c'est bloqué par GitHub). Pas de branche `test`, `final`, `v2`.

## 3. Pull requests

**Une PR = un seul sujet. Petite = facile à relire.**

Une PR contient :

- Une description claire : ce que ça fait, et pourquoi
- Comment tester : 2 ou 3 étapes
- Des captures d'écran si c'est visuel

Une PR ne contient pas :

- Deux fonctionnalités mélangées
- Du refactoring au hasard en plus
- Du code commenté ou mort
- Un `.env.local`, une clé ou un secret

**La CI doit être verte avant de fusionner.** C'est la règle la plus importante du dépôt : une PR dont la CI est rouge ne se fusionne pas, et GitHub le bloque.

On ouvre la PR en draft tant qu'elle n'est pas finie, et on la passe en "ready" quand elle est testée en local.

## 4. Relecture

- On se relit l'un l'autre. On ne fusionne pas sa propre PR sans approbation.
- Délai : 24 h maximum en semaine pour relire. Si c'est urgent, on prévient par message.
- Celui qui relit vérifie : est-ce que ça marche ? est-ce lisible ? est-ce que ça casse autre chose ?
- On approuve, on commente ou on demande des changements. On ne fusionne pas une PR qui a des commentaires non résolus.
- Une PR ne reste pas ouverte plus de 2 ou 3 jours. Si c'est gros, on la découpe.

**Si l'autre ne répond pas** : après 24 h, on envoie un message. Après 48 h, si la CI est verte et que le changement est petit, le propriétaire du dépôt peut fusionner avec la dérogation prévue dans les règles de GitHub, puis prévient l'autre, qui relit après coup. Pour un gros changement, on attend.

## 5. Conflits

Un conflit arrive quand deux branches changent les mêmes lignes. Git ne choisit pas pour nous.

Dès qu'une PR est fusionnée dans `main`, toutes les autres branches ouvertes ont du retard sur `main`. **Celui dont la PR est la prochaine à fusionner met sa branche à jour, et résout les conflits chez lui, sur sa branche.** Pourquoi sur sa branche : `main` est la version déployée, donc on ne la casse jamais. En résolvant sur sa branche, la CI et la preview vérifient le résultat avant qu'il atteigne `main`.

1. `git switch main` puis `git pull`
2. `git switch ma-branche` puis `git merge main`
3. On résout à la main, fichier par fichier. On ne choisit pas au hasard : on comprend les deux versions.
4. On lance `pnpm lint && pnpm typecheck && pnpm test && pnpm build`, on commite, on pousse.

La meilleure défense : se répartir les fichiers (section 1) et faire des PR courtes.

## 6. Base de données (Supabase)

**Chacun a SON projet Supabase de développement. On ne partage pas le projet de dev.**

Pourquoi : si on pousse tous les deux des migrations sur la même base, on écrase le schéma et les données de l'autre, et on ne sait plus qui a cassé quoi.

Règles :

1. **On ne modifie jamais une migration déjà appliquée.** On en crée une nouvelle. Supabase retient quelles migrations ont déjà été appliquées : une migration modifiée après coup ne se rejoue pas, et les bases se retrouvent différentes sans que personne le voie.
2. **On prévient l'autre avant de toucher à une table existante.**

Quand une PR change le schéma, la description précise :

- Le nom de la migration
- Les tables touchées
- Si ça casse quelque chose (renommage, suppression de colonne...)
- Comment tester

On ne modifie jamais la base de production à la main dans le tableau de bord : tout passe par des migrations.

## 7. Secrets

- `.env.local` n'est jamais commité. Le fichier `.env.example` liste les variables, sans les valeurs.
- Si une clé a été commitée, même une seule fois, elle est compromise : on la régénère dans Supabase, et on prévient l'autre.
