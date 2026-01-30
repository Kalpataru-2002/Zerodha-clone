import OpenAccount from "../OpenAccount";

function Hero() {
    return ( 
        <div className="container">
            <div className="row text-center p-5 mt-5 mb-5">
                <h1 className="fs-3 ">Charges</h1>
                <h2 className="text-muted fs-5 mt-2 ">List of all charges and taxes</h2>
            </div>
            <div className="row text-center p-5 mt-5">
                <div className="col-lg-4 col-md-12">
                    <img src="media/images/pricingEquity.svg" alt="pricingEquity" style={{width:'60%'}}/>
                    <h2 className="mt-4 text-muted mb-4">Free equity delivery</h2>
                    <p>All equity delivery investments (NSE, BSE), are absolutely free — ₹ 0 brokerage.</p>
                </div>
                <div className="col-lg-4 col-md-12">
                    <img src="media/images/intradayTrades.svg" alt="intradayTrades" style={{width:'60%'}} />
                    <h2 className="mt-4 text-muted mb-4">Intraday and F&O trades</h2>
                    <p>Flat ₹ 20 or 0.03% (whichever is lower) per executed order on intraday trades across equity, currency, and commodity trades. Flat ₹20 on all option trades.</p>
                </div>
                <div className="col-lg-4 col-md-12">
                    <img src="media/images/pricingMF.svg" alt="pricingMF" style={{width:'60%'}}/>
                    <h2 className="mt-4 text-muted mb-4">Free direct MF</h2>
                    <p>All direct mutual fund investments are absolutely <br/>free — ₹ 0 commissions & DP charges.</p>
                </div>
            </div>
            <OpenAccount />
        </div>
     );
}

export default Hero;