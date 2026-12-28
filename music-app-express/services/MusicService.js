// MusicService : choisit les plateformes, appelle leurs API en parallèle
// et rassemble les chansons.
class MusicService {
  constructor(providers) {
    this.providers = providers   // tableau de MusicProvider (iTunes, Deezer...)
  }

  // Liste des plateformes : [{ id, name }, ...]
  getProviders() {
    return this.providers.map(p => ({ id: p.id, name: p.name }))
  }

  // Trouve le provider qui correspond à l'id (ex: "deezer")
  findProvider(id) {
    const provider = this.providers.find(p => p.id === id)
    if (!provider) throw new Error('Plateforme inconnue : ' + id)
    return provider
  }




  
  // Top chansons des plateformes demandées (ids vide → toutes)
  async getTopSongs(ids = [], limit = 10) {
    if (ids.length === 0) {
      ids = this.providers.map(p => p.id)
    }

    const results = await Promise.allSettled(
      ids.map(async id => this.findProvider(id).getTopSongs(limit))
    )

    let songs = []
    results.forEach((r, i) => {
      if (r.status === 'fulfilled') {
        songs = songs.concat(r.value)
      } else {
        console.log('Erreur avec ' + ids[i] + ' : ' + r.reason.message)
      }
    })

    return songs
  }
}

module.exports = MusicService
