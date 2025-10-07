import React, { useState, useEffect } from "react";
import NewsItem from "./NewsItem";
import InfiniteScroll from 'react-infinite-scroll-component';

export default function Home({language,q}) {
  let [articles, setArticles] = useState([])
  let [totalResults, setTotalResults] = useState(0)
  let size = 18
  let [page, setPage] = useState(1)

  async function getAPIData() {
    try {
      const url = `/api/news?q=${encodeURIComponent(q)}&page=1&pageSize=${size}&language=${language}`
      let response = await fetch(url)
      response = await response.json()
      if (response.articles) {
        setArticles(response.articles.filter((x) => x.title !== "[Removed]"))
        setTotalResults(response.totalResults)
        setPage(1)
      }
    } catch (err) {
      console.error('fetch error', err)
    }
  } 

  let fetchData = async() => {
    try {
      const nextPage = page + 1
      const url = `/api/news?q=${encodeURIComponent(q)}&page=${nextPage}&pageSize=${size}&language=${language}`
      let response = await fetch(url)
      response = await response.json()
      if (response.articles) {
        setArticles((prev) => prev.concat(response.articles.filter((x) => x.title !== "[Removed]")))
        setPage(nextPage)
      }
    } catch (err) {
      console.error('fetch error', err)
    }
  }

  useEffect(() => {
    getAPIData()
  },[language, q])
 
    return (
      <>
        <div className="container-fluid my-3">
          <h5 className="background text-center p-2">
            {q} News Articles
          </h5>
          <InfiniteScroll
  dataLength={articles.length} //This is important field to render the next data
  next={fetchData}
  hasMore={articles.length < totalResults}
  loader={
  <div className="my-3 text-center">
    <div class="spinner-border" role="status">
  <span class="visually-hidden">Loading...</span>
</div>
  </div>
  }
  
>
          <div className="row">
            {articles.map((item, index) => {
              return (
                <NewsItem
                key={index}
                source={item.source}
                title={item.title}
                description={item.description}
                url={item.url}
                pic={item.urlToImage}
                date={item.publishedAt}
                />
              );
            })}
          </div>
            </InfiniteScroll>
        </div>
      </>
    );
}
