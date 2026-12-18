function ProcessSection() {
    return (
        <section className="process-section">
            <div className="process-title">
                <span>08 / HOW IT WORKS</span>

                <h2>
                    FROM MATH
                    <br />
                    TO PIXEL.
                </h2>
            </div>

            <div className="process-grid">
                <div>
                    <span>01</span>
                    <h3>CALCULATE</h3>

                    <p>
                        Calculate coordinates using the midpoint decision
                        parameter.
                    </p>
                </div>

                <div>
                    <span>02</span>
                    <h3>REFLECT</h3>

                    <p>
                        Generate eight symmetrical points from one coordinate.
                    </p>
                </div>

                <div>
                    <span>03</span>
                    <h3>RASTERIZE</h3>

                    <p>
                        Convert coordinate positions into colored RGBA pixels.
                    </p>
                </div>

                <div>
                    <span>04</span>
                    <h3>ANIMATE</h3>

                    <p>
                        Update the pixel trail or construction frame by frame.
                    </p>
                </div>
            </div>
        </section>
    );
}

export default ProcessSection;
