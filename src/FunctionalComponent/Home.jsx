import React, { useState, useEffect } from "react";
import NewsItem from "./NewsItem";
import InfiniteScroll from 'react-infinite-scroll-component';

export default function Home({language,q}) {
  let [articles, setArticles] = useState([])
  let [totalResults, setTotalResults] = useState(0)
  let size = 18
  let [page, setPage] = useState(1)

  async function getAPIData() {
    let response = await fetch(
        `https://newsapi.org/v2/everything?q=${q}&pageSize=${size}&sortBy=publishedA&language=${language}&apiKey=710e24d8e72f42ddbe3298d0d003c091`
    );
    response = await response.json();
    if(response.articles){
      setArticles(response.articles.filter((x)=>x.title!=="[Removed]"))
      setTotalResults(response.totalResults)
    }
  } 

  let fetchData = async() => {
    setPage(page+1);
    let response = await fetch(`https://newsapi.org/v2/everything?q=${q}&page=${page}&pageSize=${size}&sortBy=publishedA&language=${language}&apiKey=710e24d8e72f42ddbe3298d0d003c091&page=${page}`)
      response = await response.json()
      if(response.articles){
        setArticles(articles.concat(response.articles.filter((x) => x.title != "[Removed]")))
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
