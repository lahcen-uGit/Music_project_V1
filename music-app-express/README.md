# Top Songs — version Express.js

Petite application web qui affiche le top 10 des chansons de **iTunes**, **Deezer**, **Audius** et **Apple Music** sur une seule page.

## Diagramme de classes

![Diagramme de classes](./diagram.png)

(Source du diagramme : `diagram.dot`, généré avec Graphviz : `dot -Tpng diagram.dot -o diagram.png`)

## Structure

```
music-app-express/
├── server.js                       ← démarre l'app : assemble les objets, associe les routes
├── controllers/
│   └── MusicController.js          ← reçoit les requêtes HTTP et appelle le service
├── services/
│   └── MusicService.js             ← appelle les providers et rassemble les chansons
├── providers/
│   ├── MusicProvider.js            ← classe de base (abstraite)
│   ├── ItunesProvider.js           ← hérite de MusicProvider
│   ├── DeezerProvider.js           ← hérite de MusicProvider
│   ├── AudiusProvider.js           ← hérite de MusicProvider
│   └── AppleMusicProvider.js       ← hérite de MusicProvider
├── models/
│   └── Song.js                     ← format commun d'une chanson
├── public/
│   └── index.html                  ← la page web
├── diagram.png / diagram.dot       ← diagramme de classes
├── sequence.png / sequence.svg     ← diagramme de séquence
├── package.json
└── Dockerfile
```

## Les classes

| Classe | Rôle |
|---|---|
| `MusicController` | Lit la requête (`req.query`), appelle le service, renvoie `res.json(...)` |
| `MusicService` | Reçoit la liste des providers, trouve ceux demandés (`findProvider`), appelle leurs API en parallèle, fusionne les résultats |
| `MusicProvider` | Classe abstraite : `id`, `name`, `getTopSongs(limit)` à redéfinir |
| `ItunesProvider`, `DeezerProvider`, `AudiusProvider`, `AppleMusicProvider` | Chacune appelle *son* API et renvoie des `Song` |
| `Song` | `rank`, `title`, `artist`, `cover`, `provider` |

## Routes

| Route | Rôle |
|---|---|
| `GET /` | renvoie la page `public/index.html` |
| `GET /api/providers` | liste des plateformes |
| `GET /api/songs?providers=itunes,deezer` | chansons des plateformes choisies |

## Lancer sans Docker

```bash
npm install
npm start
```
Puis ouvrir http://localhost:3000

## Lancer avec Docker

```bash
docker build -t music-app-express .
docker run --rm -it -p 3000:3000 music-app-express
```
Puis ouvrir http://localhost:3000

## Ajouter une plateforme

1. Créer `providers/MonProvider.js` : une classe qui `extends MusicProvider` et redéfinit `getTopSongs(limit)`.
2. L'ajouter dans le tableau `providers` de `server.js` : `new MonProvider()`.

Rien à changer dans `MusicController`, `MusicService`, `server.js` ou la page.
