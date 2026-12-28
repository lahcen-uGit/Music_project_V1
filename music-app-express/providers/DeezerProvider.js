const MusicProvider = require('./MusicProvider')
const Song = require('../models/Song')

class DeezerProvider extends MusicProvider {
  constructor() {
    super('deezer', 'Deezer')
  }

  async getTopSongs(limit = 10) {
    const url = `https://api.deezer.com/chart/0/tracks?limit=${limit}`
    const res = await fetch(url)
    const data = await res.json()
    const tracks = data.data || []

    return tracks.map((t, i) => new Song(
      i + 1,
      t.title,
      t.artist.name,
      t.album.cover_big,
      this.name
    ))
  }
}

module.exports = DeezerProvider
