function LeftSection({
  imageUrl,
  productName,
  productDescription,
  tryDemo,
  learnMore,
  googlePlay,
  appStore,
}) {
  return (
    <div className="container p-3">
      <div className="row">
        <div className="col-1"></div>
        <div className="col-lg-5 col-md-12">
          <img src={imageUrl} />
        </div>
        <div className="col-2"></div>
        <div className="col-lg-4 col-md-12 mt-4 text-muted">
          <h2 className="mt-3 mb-3">{productName}</h2>
          <p> {productDescription}</p>
          <div className="mt-3 mb-4 ">
            <a href="" style={{ textDecoration: "none" }}>
              {tryDemo}
              <i
                style={{ fontSize: "12px" }}
                class="fa-solid fa-arrow-right"
              ></i>
            </a>
            <a href="" style={{ textDecoration: "none", marginLeft: "50px" }}>
              {learnMore}
              <i
                style={{ fontSize: "12px" }}
                class="fa-solid fa-arrow-right"
              ></i>
            </a>
          </div>
          <div>
            <a href="" style={{ textDecoration: "none" }}>
              {googlePlay}
              <img src="media/images/googlePlayBadge.svg" />
            </a>
            <a href="" style={{ textDecoration: "none", marginLeft: "25px" }}>
              {appStore} <img src="media/images/appstoreBadge.svg" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LeftSection;
