const MusicProvider = require('./MusicProvider')
const Song = require('../models/Song')

class AppleMusicProvider extends MusicProvider {
  constructor(country = 'us') {
    super('applemusic', 'Apple Music')
    this.country = country   // code pays : 'us', 'fr', 'gb'...
  }

  async getTopSongs(limit = 10) {
    const url = `https://rss.applemarketingtools.com/api/v2/${this.country}/music/most-played/${limit}/songs.json`
    const res = await fetch(url)
    const data = await res.json()
    const results = data.feed.results || []

    return results.map((s, i) => new Song(
      i + 1,
      s.name,
      s.artistName,
      s.artworkUrl100.replace('100x100', '400x400'),
      this.name
    ))
  }
}

module.exports = AppleMusicProvider
