const MusicProvider = require('./MusicProvider')
const Song = require('../models/Song')

class ItunesProvider extends MusicProvider {
  constructor() {
    super('itunes', 'iTunes')
  }

  async getTopSongs(limit = 10) {
    const url = `https://itunes.apple.com/WebObjects/MZStoreServices.woa/ws/RSS/topsongs/limit=${limit}/json`
    const res = await fetch(url)
    const data = await res.json()
    const entries = data.feed.entry || []

    return entries.map((e, i) => new Song(
      i + 1,
      e['im:name'].label,
      e['im:artist'].label,
      e['im:image'][e['im:image'].length - 1].label,
      this.name
    ))
  }
}

module.exports = ItunesProvider
