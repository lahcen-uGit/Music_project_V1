// Format commun d'une chanson, quelle que soit la plateforme
class Song {
  constructor(rank, title, artist, cover, provider) {
    this.rank = rank
    this.title = title
    this.artist = artist
    this.cover = cover
    this.provider = provider
  }
}

module.exports = Song
