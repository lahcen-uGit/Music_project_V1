const MusicProvider = require('./MusicProvider')
const Song = require('../models/Song')

class AudiusProvider extends MusicProvider {
  constructor() {
    super('audius', 'Audius')
  }

  async getTopSongs(limit = 10) {
    const url = `https://discoveryprovider.audius.co/v1/tracks/trending?limit=${limit}`
    const res = await fetch(url)
    const data = await res.json()
    const tracks = data.data || []

    return tracks.map((t, i) => new Song(
      i + 1,
      t.title,
      t.user.name,
      t.artwork ? t.artwork['480x480'] : '',
      this.name
    ))
  }
}

module.exports = AudiusProvider
