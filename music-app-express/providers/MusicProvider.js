// Classe de base (abstraite) : chaque plateforme hérite de cette classe
// et DOIT redéfinir getTopSongs(limit).
class MusicProvider {
  constructor(id, name) {
    this.id = id
    this.name = name
  }

  // Renvoie une promesse d'un tableau de Song
  async getTopSongs(limit = 10) {
    throw new Error('getTopSongs() doit être redéfinie dans ' + this.constructor.name)
  }
}

module.exports = MusicProvider
