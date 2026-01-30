
function Stats() {
    return ( 
        <div className="container p-3">
            <div className="row p-5">
                <div className="col-lg-6 col-md-12 p-5">
                    <h1 className="fs-3 mb-4 text-body">Trust with confidence</h1> <br/>
                    <h2 className="fs-4 text-muted">Customer-first always</h2>
                    <p className="text-muted">That's why 1.6+ crore customers trust Zerodha with ~ ₹6 lakh crores of equity investments, making us India’s largest broker; 
                        contributing to 15% of daily retail exchange volumes in India.
                    </p>
                    <br/>
                    <h2 className="fs-4 text-muted">No spam or gimmicks</h2>
                    <p className="text-muted">No gimmicks, spam, "gamification", or annoying push notifications. 
                        <br/>High quality apps that you use at your pace, the way you like. 
                        <br/><a href="" style={{textDecoration:'none'}} >Our philosophies.</a>
                    </p> 
                    <br/>
                    <h2 className="fs-4 text-muted">The Zerodha universe</h2>
                    <p className="text-muted">Not just an app, but a whole ecosystem. Our investments in 30+ fintech startups offer
                        you tailored services specific to your needs.
                    </p> 
                    <br/>
                    <h2 className="fs-4 text-muted">Do better with money</h2>
                    <p className="text-muted">With initiatives like Nudge and Kill Switch, we don't just facilitate transactions, 
                        but actively help you do better with your money.
                    </p> 
                </div>
                <div className="col-lg-6 col-md-12 p-5">
                    <img src="media/images/ecosystem.png" alt="ecosystem" style={{width:"99%"}}/>
                    <div className="text-center mt-">
                        <a href="" style={{textDecoration:'none'}} className="mx-3">Explore our products <i style={{fontSize:'12px'}}  class="fa-solid fa-arrow-right"></i></a>
                        <a href=""  style={{textDecoration:'none'}}>Try Kite demo <i style={{fontSize:'12px'}}  class="fa-solid fa-arrow-right"></i></a>
                    </div>
                </div>
                <div className="text-center">
                    <img src="media\images\pressLogos.png" alt="PressLogos" style={{width:"60%"}}/>
                </div>
            </div>
        </div>
     );
}

export default Stats;