
function Education() {
    return (
        <div className="container">
            <div className="row">
                <div className="col-lg-6 col-md-12 mb-3">
                    <img src="media/images/education.svg" alt="education" />
                </div>
                <div className="col-lg-6 col-md-12 mt-5">
                    <h1 className="mb-3 fs-3 text-body">Free and open market education</h1>
                    <p> Varsity, the largest online stock market education book in the world
                        <br/>covering everything from the basics to advanced trading.
                    </p>
                    <a href="" style={{ textDecoration: 'none' }}>Varsity <i style={{fontSize:'12px'}}  class="fa-solid fa-arrow-right"></i></a>
                    <p className="mt-5">TradingQ&A, the most active trading and investment community in
                        <br/>India for all your market related queries.
                    </p>
                    <a href="" style={{ textDecoration: 'none' }}>TradingQ&A<i style={{fontSize:'12px'}}  class="fa-solid fa-arrow-right"></i></a>
                </div>
            </div>
        </div>
    );
}

export default Education;