function Universe() {
  return (
    <div className="container">
      <div className="row text-center mb-5">
        <h1 className="fs-3 mb-4">The Zerodha Universe</h1>
        <h3 className="fs-6">
          Extend your trading and investment experience even further with our
          partner platforms
        </h3>
      </div>
      <div className="row p-5 text-center">
        <div className="col-lg-4 col-md-6">
          <img
            src="media/images/zerodhaFundhouse.png"
            alt="zerodhaFundHouse"
            style={{ width: "50%" }}
          />
          <p className="UniverseP">
            Our asset management venture that is creating simple and transparent
            index funds to help you save for your goals.
          </p>
        </div>
        <div className="col-lg-4 col-md-6">
          <img
            src="media/images/sensibullLogo.svg"
            alt="sensibulllogo"
            style={{ width: "50%" }}
          />
          <p className="UniverseP">
            Options trading platform that lets you create strategies, analyze
            positions, and examine data points like open interest, FII/DII, and
            more.
          </p>
        </div>
        <div className="col-lg-4 col-md-6">
          <img
            src="media/images/streakLogo.png"
            alt="streak"
            style={{ width: "50%" }}
          />
          <p className="UniverseP">
            Systematic trading platform that allows you to create and backtest
            strategies without coding.
          </p>
        </div>
      </div>
      <div className="row p-5 text-center">
        <div className="col-lg-4 col-md-6">
          <img
            src="media/images/smallcaseLogo.png"
            alt="smallcase"
            style={{ width: "50%" }}
          />
          <p className="UniverseP">
            Thematic investing platform that helps you invest in diversified
            baskets of stocks on ETFs.
          </p>
        </div>
        <div className="col-lg-4 col-md-6">
          <img
            src="media/images/dittoLogo.png"
            alt="dittologo"
            style={{ width: "50%" }}
          />
          <p className="UniverseP">
            Personalized advice on life and health insurance. No spam and no
            mis-selling. Sign up for free
          </p>
        </div>
        <div className="col-lg-4 col-md-6">
          <img
            src="media/images/tijori.svg"
            alt="streak"
            style={{ width: "50%" }}
          />
          <p className="UniverseP">
            Investment research platform that offers detailed insights on
            stocks, sectors, supply chains, and more.
          </p>
        </div>
      </div>
      <div className="row text-center mb-5">
        <a href="/signup"><button className="p-2 btn btn-primary fs-6 mt-3 mb-5" style={{width:"15%", margin:"0 auto"}}>Sign up for free</button></a>
      </div>
    </div>
  );
}

export default Universe;
