const express = require('express')
const path = require('path')
const ItunesProvider = require('./providers/ItunesProvider')
const DeezerProvider = require('./providers/DeezerProvider')
const AudiusProvider = require('./providers/AudiusProvider')
const AppleMusicProvider = require('./providers/AppleMusicProvider')
const MusicService = require('./services/MusicService')
const MusicController = require('./controllers/MusicController')

const app = express()
const PORT = process.env.PORT || 3000

// 1) Assembler les objets (injection de dépendance)
//    Providers → Service → Controller
const providers = [
  new ItunesProvider(),
  new DeezerProvider(),
  new AudiusProvider(),
  new AppleMusicProvider()
]
const musicService = new MusicService(providers)
const musicController = new MusicController(musicService)


app.use(express.static(path.join(__dirname, 'public')))

//  Associer chaque route à une méthode du contrôleur
app.get('/api/providers', (req, res) => musicController.getProviders(req, res))


app.get('/api/songs', (req, res) => musicController.getSongs(req, res))

//  Démarrer le serveur
app.listen(PORT, () => {
  console.log('Serveur lancé sur http://localhost:' + PORT)
})
