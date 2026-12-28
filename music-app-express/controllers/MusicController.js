// MusicController : reçoit les requêtes HTTP, appelle le service, renvoie la réponse.
// Il ne contient aucune logique métier : il délègue tout à MusicService.
class MusicController {
  constructor(service) {
    this.service = service   // MusicService
  }

  // GET /api/providers
  getProviders(req, res) {
    res.json(this.service.getProviders())
  }



  // GET /api/songs?providers=itunes,deezer
  async getSongs(req, res) {
    const ids = req.query.providers ? req.query.providers.split(',') : []   // ["itunes", "deezer"]
    const songs = await this.service.getTopSongs(ids, 10)
    res.json(songs)
  }
}

module.exports = MusicController
