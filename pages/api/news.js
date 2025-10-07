export default async function handler(req, res) {
  const { q = 'All', page = 1, pageSize = 18, language = 'en' } = req.query
  const key = process.env.NEWSAPI_KEY

  if (!key) {
    return res.status(500).json({ error: 'NEWSAPI_KEY is not set on the server. Add it to .env.local' })
  }

  const params = new URLSearchParams()
  params.set('q', q)
  params.set('page', page)
  params.set('pageSize', pageSize)
  params.set('language', language)
  params.set('sortBy', 'publishedAt')
  params.set('apiKey', key)

  const url = `https://newsapi.org/v2/everything?${params.toString()}`

  try {
    const r = await fetch(url)
    const data = await r.json()
    return res.status(200).json(data)
  } catch (err) {
    console.error('news api proxy error', err)
    return res.status(500).json({ error: 'Error fetching NewsAPI', detail: err.message })
  }
}
