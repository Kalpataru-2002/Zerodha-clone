function Hero() {
  return (
    <div className="container-fluid border" style={{ backgroundColor: "#f1f1f1d4" }}>
      <div className="row p-4">
        <div className="col-1"></div>
        <div className="col-5 mt-4">
          <h1 className="fs-2 ">Support Portal</h1>
        </div>
        <div className="col-5 mt-4 mb-5" style={{ textAlign: "end" }}>
          <button className="p-2 btn btn-primary">My tickets</button>
        </div>
        <div className="col-1"></div>
        <form className="d-flex " role="search">
          <div className="col-1"></div>
          <input
            class="form-control me-2 p-3"
            type="search"
            placeholder= "How do I open my account? How do I activate F & O..."
          />
          <div className="col-1"></div>
        </form>
      </div>
    </div>
  );
}

export default Hero;
