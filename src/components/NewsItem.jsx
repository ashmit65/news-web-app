export default function NewsItem(props) {
  return (
    <div className="col-xl-2 col-lg-3 col-md-4 col-sm-6 col-12">
      <div className="card">
        <img
          src={props.pic ? props.pic : "/image/noimage.jpg"}
          height={150}
          width="100%"
          className="card-img-top"
          alt="..."
        />
        <div className="card-body">
          <h5 className="card-title">{props.title}</h5>
          <div className="card-source-date">
            <p>{props.source?.name || "Unknown Source"} </p>
            <p>{props.date ? new Date(props.date).toLocaleDateString() : ''}</p>
          </div>
          <p className="card-text">{props.description}</p>
          <a
            href={props.url}
            target="_blank"
            rel="noreferrer"
            className="btn btn-primary w-100 background"
          >
            Read Full Article
          </a>
        </div>
      </div>
    </div>
  )
}
