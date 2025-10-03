import React, { Component } from "react";

export default class NewsItem extends Component {
  render() {
    return (
      <div className="col-xl-2 col-lg-3 col-md-4 col-sm-6 col-12">
        <div className="card">
          <img src={this.props.pic?this.props.pic:"/image/noimage.jpg"} height={150} width='100%' className="card-img-top" alt="..." />
          <div className="card-body">
            <h5 className="card-title">{this.props.title}</h5>
            <div className="card-source-date">
              <p>{this.props.source?.name || "Unknown Source"} </p>
              <p>{new Date(this.props.date).toLocaleDateString()}</p>
            </div>
            <p className="card-text">
              {this.props.description}
            </p>
            <a href={this.props.url} target="/blank" className="btn btn-primary w-100 background">
              Read Full Acrticle
            </a>
          </div>
        </div>
      </div>
    );
  }
}
