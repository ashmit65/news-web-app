import { useState, useEffect } from 'react'
import NewsItem from './NewsItem'
import NewsItemSkeleton from './NewsItemSkeleton'
import InfiniteScroll from 'react-infinite-scroll-component'
import Navbar from './Navbar'
import Footer from './Footer'
import { useStateContext } from '../state/State'

export default function Home({ q }) {
  const { language, setSearch } = useStateContext()
  const [articles, setArticles] = useState([])
  const [totalResults, setTotalResults] = useState(0)
  const size = 18
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(true)

  async function getAPIData() {
    try {
      setLoading(true)
      setPage(1)
      const url = `/api/news?q=${encodeURIComponent(q)}&pageSize=${size}&language=${language}`
      const res = await fetch(url)
      const data = await res.json()
      if (data.articles) {
        setArticles(data.articles.filter((x) => x.title !== '[Removed]'))
        setTotalResults(data.totalResults)
      }
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const fetchData = async () => {
    const nextPage = page + 1
    setPage(nextPage)
    try {
  const url = `/api/news?q=${encodeURIComponent(q)}&page=${nextPage}&pageSize=${size}&language=${language}`
  const res = await fetch(url)
      const data = await res.json()
      if (data.articles) {
        setArticles((prev) => prev.concat(data.articles.filter((x) => x.title !== '[Removed]')))
      }
    } catch (err) {
      console.error(err)
    }
  }

  useEffect(() => {
    setPage(1)
    setSearch(q === 'All' ? '' : q)
    getAPIData()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [language, q])

  return (
    <>
      <Navbar />
      <div className="container-fluid my-3">
        <h5 className="background text-center p-2">{q} News Articles</h5>
        
        {/* ✅ INITIAL LOADING SKELETON */}
        {loading ? (
          <div className="row">
            {Array.from({ length: 18 }).map((_, i) => (
              <NewsItemSkeleton key={i} />
            ))}
          </div>
        ) : (
          <InfiniteScroll dataLength={articles.length} next={fetchData} hasMore={articles.length < totalResults} loader={<div className="my-3 text-center"><div className="spinner-border" role="status"><span className="visually-hidden">Loading...</span></div></div>}>
            <div className="row">
              {articles.map((item, index) => (
                <NewsItem key={index} source={item.source} title={item.title} description={item.description} url={item.url} pic={item.urlToImage} date={item.publishedAt} />
              ))}
            </div>
          </InfiniteScroll>
        )}
      </div>
      <Footer />
    </>
  )
}
