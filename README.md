hanger mon compte # MelodyMasters

MVP web installable de blind test musical, solo et sans compte. L'application sert les extraits depuis les résultats de playlists Deezer, sans catalogue de morceaux renseigné à la main.

## Démarrer en local

Prérequis : Node.js 18 ou plus récent.

```powershell
npm start
```

Ouvrir ensuite <http://localhost:4173>. Le serveur écoute le port `4173` par défaut ; la variable d'environnement `PORT` permet de le remplacer. Les appels à Deezer passent par le serveur local, et une connexion Internet est nécessaire pour composer et jouer une partie.

## Parcours livré

- Accueil, règles, catégories (dont Metal), critères réinitialisés à chaque partie, préparation et lancement d'une partie.
- Lecture des extraits, pause/reprise, réponse automatique, progression, transition, fin de partie et nouvelle sélection.
- Vérification des titres non bloquante, compte à rebours sur le même écran, progression stable entre écoute et réponse, commandes de pause/reprise et de sortie.
- Thèmes sombre et clair, sélection indépendante des répertoires français et international, et nombre d'extraits réglable de 10 à 100.
- Les critères ne sont pas enregistrés entre les parties.
- Les identifiants des titres réellement lancés sont mémorisés dans le navigateur et exclus des prochaines parties sur cet appareil. L’historique peut être réinitialisé depuis l’écran des critères ; les fichiers audio ne sont pas stockés localement.
- Application installable (manifest et shell mis en cache). Le cache ne permet pas de jouer hors connexion.
- Relais Deezer côté serveur, mise en cache temporaire des playlists, filtres de titres et réserve de remplacement.

Les recherches de playlists et les identifiants de genre Deezer autorisés sont configurés dans `catalog-sources.json`. Les genres, dates et types sont enrichis depuis les fiches d'albums ; les niveaux de notoriété combinent le rang du morceau et le nombre de fans cumulés de son artiste. Les compteurs d'artistes et les fiches d'albums sont gardés en cache mémoire 24 h. Les titres sans genre correspondant à leur catégorie sont exclus ; « Tous styles » conserve toutes les sources. Les catalogues de playlists sont gardés 10 min. Les liens audio sont rafraîchis au lancement puis à chaque nouvel extrait, car ils peuvent expirer. Le relais limite les appels à 45 requêtes par fenêtre glissante de 5 s.

Le classement par répertoire dépend des recherches de sources configurées (Deezer ne donne pas de langue fiable sur chaque titre) ; les niveaux de notoriété combinent le rang du titre et les fans cumulés de l'artiste principal. Le cache est en mémoire et ne constitue pas encore l'index régénéré périodiquement décrit dans la spécification technique. Les heuristiques (dont la détection des compilations et des rééditions) et les conditions d'utilisation des extraits doivent être validées avant une publication publique.

Les pages Mentions légales et Confidentialité affichent volontairement un rappel de contenu à renseigner : aucun texte juridique n'était fourni. Le nom et la direction artistique MelodyMasters reprennent le nom des maquettes ; le design applique le thème sombre Disco néon du design system.

## Vérifications

```powershell
npm test
node --check server.js
node --check public/app.js
```
