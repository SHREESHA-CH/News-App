import { useEffect, useState } from 'react';
import './App.css';
import News from './News';

function App() {

  let [articles,setArticles]=useState([]);
  let [category,setCategory]=useState("India");
  let [date,setDate]=useState("2025-10-05");

  useEffect(()=>{
    fetch(`https://newsapi.org/v2/everything?q=${category}&from=${date}&apiKey=c5bcd429d8714aa8abead2bbb870ef20`)
    .then((response)=>response.json())
    .then((news)=>{
      setArticles(news.articles);
      console.log(news.articles)
    })
    .catch((err)=>{
      console.log(err)
    })
  },[category,date])


  return (
    <div className="App">


      <header className='header'>
        <h1>Parso Tak</h1>
        <input type='text' onChange={(event)=>{
          if(event.target.value!=="")
          {
            setCategory(event.target.value);
          } 
          else
          {
            setCategory("india")
          }  
        }} placeholder='Search News'></input>

        <input type='date' onChange={(event)=>{
          if(event.target.value!=="")
          {
            setDate(event.target.value);
          } 
          else
          {
            setDate("2025-10-05")
          }  
        }} placeholder='Search date'></input>

      </header>



      <section className='news-articles'>
        {

          articles.length!==0?

          articles.map((article)=>{
            return(
              <News article={article}></News>
            )
          })
          :
          <h3>No news found for Searched text</h3>
        }

      </section>
    </div>
  );
}

export default App;
