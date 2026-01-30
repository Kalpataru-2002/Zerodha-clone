function Team() {
  return (
    <div className="container">
      <div className="row">
        <h1 className="text-center mt-5 mb-5 fs-4 text-muted">People</h1>
      </div>
      <div className="row">
        <div className="col-2"></div>
        <div className="col-lg-4 col-md-12 text-center mt-5 mb-5 p-3">
          <img src="media/images/nithinKamath.jpg" alt="nithinKamath" style={{width: '80%', borderRadius:'100%'}}/>
          <p className="mt-3 mb-3 text-muted"><b>Nithin Kamath</b></p>
          <p className="text-muted mb-5"><b>Founder, CEO</b></p>
        </div>

        <div className="col-lg-5 col-md-12 mt-5 mb-5 p-5"  style={{ lineHeight: "1.8", fontSize: "1.1rem" }} >
            <p>
                Nithin bootstrapped and founded Zerodha in 2010 to overcome the hurdles he faced during his decade long stint as a trader. Today, Zerodha has changed the landscape of the Indian broking industry.
            </p>
            <p>
                He is a member of the SEBI Secondary Market Advisory Committee (SMAC) and the Market Data Advisory Committee (MDAC).
            </p>
            <p>
                Playing basketball is his zen.
            </p>
            <p>
                Connect on<a href="" style={{textDecoration:'none'}}> Homepage </a>/ <a href="" style={{textDecoration:'none'}}> TradingQnA </a> / <a href="" style={{textDecoration:'none'}}> Twitter </a>
            </p>
            <div className="col-1 mb-5"></div>
        </div>
        <div className="row text-center text-muted p-5 mb-5">
            <div className="col-lg-4 col-md-12">
                <img src="media/images/Nikhil.jpg" alt="nikhil kamath" style={{width: '70%', borderRadius:'100%'}}/>
                <h5 className="mt-4">Nikhil Kamath</h5>
                <p>Co-founder & CFO</p>
            </div>
            <div className="col-lg-4 col-md-12">
                <img src="media/images/Kailash.jpg" alt="Kailash" style={{width: '70%', borderRadius:'100%'}}/>
                <h5 className="mt-4">Dr. Kailash Nadh</h5>
                <p>CTO</p>
            </div>
            <div className="col-lg-4 col-md-12">
                <img src="media/images/Venu.jpg" alt="Venu" style={{width: '70%', borderRadius:'100%'}}/>
                <h5 className="mt-4">Venu Madhav</h5>
                <p>COO</p>
            </div>
        </div>
      </div>
    </div>
  );
}

export default Team;
