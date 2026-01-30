function RightSection({
    imageUrl,
    productName,
    productDescription,
    learnMore,
}) {
    return (
        <div className="container">
            <div className="row mb-5 mt-5">
                <div className="col-1 mt-5 p-5"></div>
                <div className="col-lg-5 col-md-12 mt-5 text-muted p-5">
                    <h2 className="mt-5 mb-3">{productName}</h2>
                    <p> {productDescription}</p>
                    <div className="mt-3 mb-4 ">
                        <a href="" style={{ textDecoration: "none" }}>
                            {learnMore}
                            <i
                                style={{ fontSize: "12px" }}
                                class="fa-solid fa-arrow-right"
                            ></i>
                        </a>
                    </div>
                </div>
                <div className="col-lg-4 col-md-12">
                    <img src={imageUrl} />
                </div>
                <div className="col-2"></div>
            </div>
        </div>
    );
}

export default RightSection;
