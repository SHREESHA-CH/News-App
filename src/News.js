function News(props)
{
  console.log(props)
  return(

    <div className="news">
      
      <div className="news-img">
        {
          props.article.urlToImage!==null?
          <img src={props.article.urlToImage}></img>
          :
          <img src="https://png.pngtree.com/png-vector/20190820/ourmid/pngtree-no-image-vector-illustration-isolated-png-image_1694547.jpg"></img>
        }
      </div>
      <h1>{props.article.Title}</h1>
      <p>{props.article.description?.substring(0,100).concat("...")} <a href={props.article.url} target="_blank">Read More</a></p>
      
      <div className="source">
        <p>Author: {props.article.author}</p>
        <p>{props.article.source.name}</p>
      </div>

    </div>

  )
}


export default News;