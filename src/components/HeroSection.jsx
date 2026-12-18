function HeroSection() {
    return (
        <section className="hero">
            <div className="hero-copy">
                <div className="eyebrow">
                    <span>01 / PIXEL EXPERIMENT</span>
                    <span>2026 EDITION</span>
                </div>

                <h1>
                    CIRCLE
                    <span className="pink-word">GOES</span>
                    ROUND<span className="lime-dot">.</span>
                </h1>

                <p>
                    A mathematical experiment in digital geometry. Constructing
                    circles one pixel at a time. No trigonometry. Just
                    algorithms.
                </p>
            </div>

            <div className="hero-art">
                <div className="hero-circle">NO</div>

                <div className="hero-art-label">
                    <span>100%</span>
                    <strong>
                        PIXEL
                        <br />
                        POWER
                    </strong>
                </div>

                <div className="hero-x">✳</div>

                <div className="no-trig">
                    NO SIN
                    <br />
                    NO COS
                </div>
            </div>
        </section>
    );
}

export default HeroSection;
