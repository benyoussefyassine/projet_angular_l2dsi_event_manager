# EventHub

Application web pour gérer et réserver les événements des clubs de l'ISET Radès.
C'est mon mini-projet Angular 22 (L2 DSI).

## Comment lancer le projet

```bash
npm install
ng serve
```

Ensuite ouvrir http://localhost:4200

## Comptes pour tester

| E-mail | Mot de passe | Rôle |
|---|---|---|
| etudiant@iset.tn | etudiant123 | étudiant |
| club@iset.tn | club123 | organisateur |

## Ce que j'ai fait

| Exigence | État |
|---|---|
| EF-01 En-tête, pied de page, routes | ✅ |
| EF-02 Liste des événements | ✅ |
| EF-03 Recherche, filtre et tri | ✅ |
| EF-04 Page détail | ✅ |
| EF-05 Connexion et guards | ✅ |
| EF-06 Réservation | ✅ |
| EF-07 Mes réservations | ✅ |
| EF-08 Créer un événement | ✅ |
| EF-09 Page 404 | ✅ |

## Mes deux bonus

1. **localStorage** : les services `Evenements` et `Reservations` sauvegardent les données et les rechargent quand on ouvre la page. Les composants ne touchent pas à localStorage.
2. **Événements recommandés** : un bloc en bas de la page détail, chargé avec `@defer`, avec un `@placeholder` et un `@loading`.

## Quelques choix

- J'utilise `signal`, `computed`, `inject()` et les blocs `@if`, `@for`, `@switch`.
- Les données sont dans des services. Les composants peuvent seulement les lire, et c'est le service qui les modifie.
- Les pages sont chargées à la demande, sauf la liste.
- J'ai utilisé `ngModel` pour la recherche et les filtres de la liste. Les autres formulaires sont réactifs.

## Les problèmes que j'ai eus

- Après un rechargement, les dates venaient de localStorage sous forme de texte et le code plantait. J'ai dû les retransformer en `Date` avec `new Date(...)`.
- Le type `NouvelEvenement` avait le même nom que le composant de création, donc je l'ai renommé `DonneesEvenement`.
- Dans le formulaire de réservation, l'`id` de l'événement n'est pas disponible dans le constructeur. J'ai donc mis à jour le validateur `placesDisponibles` dans un `effect`.

## Limites

- La connexion est simulée dans le navigateur. Les guards servent à guider l'utilisateur, mais ce n'est pas une vraie sécurité : il faudrait un serveur.
- Si on recharge la page, on est déconnecté. Seuls les événements et les réservations sont gardés.

## Captures d'écran

Elles sont dans le dossier `docs/`.
