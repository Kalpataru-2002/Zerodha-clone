
function Pricing() {
    return (
        <div className="container p-5">
            <div className="row p-5">
                <div className="col-lg-4 col-md-12">
                    <h1 className="mb-4 fs-3 text-body">Unbeatable pricing</h1>
                    <p>We pioneered the concept of discount broking and price<br/> transparency in India.
                        Flat fees and no hidden charges.
                    </p>
                    <a href="" style={{ textDecoration: 'none' }}>See pricing <i style={{fontSize:'12px'}} class="fa-solid fa-arrow-right"></i></a>
                </div>
                <div className="col-lg-8 col-md-12 mb-5 d-flex align-items-center text-muted p-5">
                    <img src="media\images\pricing0.svg" alt="Pricing0" style={{ width: "18%" }} />
                    <span  className="pricing-span">Free account opening</span>
                    <img src="media\images\pricing0.svg" alt="Pricing0" style={{ width: "18%" }} /> 
                    <span className="pricing-span">Free equity delivery<br/>and direct mutual funds</span>
                    <img src="media\images\intradayTrades.svg" alt="Pricing0" style={{ width: "18%" }} />
                    <span className="pricing-span">Intraday and F&O</span>
                </div>
            </div>
        </div>
    );
}

export default Pricing;