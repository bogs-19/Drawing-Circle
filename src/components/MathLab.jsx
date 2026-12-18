function MathLab({ trace, formulaStep, onFormulaStepChange }) {
    const currentStep = trace[Math.min(formulaStep, trace.length - 1)];

    return (
        <section className="math-lab">
            {/* HEADER */}

            <div className="math-heading">
                <div>
                    <span>05 / MATHEMATICAL BREAKDOWN</span>

                    <h2>
                        SHOW ME
                        <br />
                        THE MATH<span>!</span>
                    </h2>
                </div>

                <div className="math-symbol">∑</div>
            </div>

            <div className="math-intro">
                <h3>THE MIDPOINT CIRCLE ALGORITHM</h3>

                <p>
                    The algorithm selects the nearest pixel to the ideal circle
                    boundary by using an integer decision parameter.
                </p>
            </div>

            {/* FORMULA CARDS */}

            <div className="formula-grid">
                <div className="formula-card formula-dark">
                    <span>01 / CIRCLE EQUATION</span>

                    <div className="big-formula">x² + y² = r²</div>

                    <p>
                        The implicit equation of a circle relative to its
                        center.
                    </p>
                </div>

                <div className="formula-card formula-lime">
                    <span>02 / INITIAL DECISION</span>

                    <div className="big-formula">p₀ = 1 − r</div>

                    <p>
                        The initial parameter determines which pixel is
                        selected.
                    </p>
                </div>

                <div className="formula-card formula-pink">
                    <span>03 / HORIZONTAL MOVE</span>

                    <div className="big-formula small-formula">
                        pₖ₊₁ = pₖ + 2xₖ₊₁ + 1
                    </div>

                    <p>
                        Used when pₖ is less than zero. Move E without
                        decreasing y.
                    </p>
                </div>

                <div className="formula-card formula-blue">
                    <span>04 / DIAGONAL MOVE</span>

                    <div className="big-formula small-formula">
                        pₖ₊₁ = pₖ + 2(xₖ₊₁ − yₖ₊₁) + 1
                    </div>

                    <p>
                        Used when pₖ is zero or positive. Move SE and decrease
                        y.
                    </p>
                </div>
            </div>

            {/* DECISION STEP EXPLORER */}

            <div className="decision-panel">
                <div className="decision-heading">
                    <div>
                        <span>06 / INTERACTIVE MATH</span>
                        <h3>DECISION STEP EXPLORER</h3>
                    </div>

                    <div className="step-badge">
                        STEP {String(formulaStep + 1).padStart(2, "0")}
                    </div>
                </div>

                <p className="decision-description">
                    Move the slider to inspect how the algorithm chooses the
                    next pixel in the first octant.
                </p>

                {/* STEP SLIDER */}

                <div className="step-slider">
                    <input
                        type="range"
                        min="0"
                        max={trace.length - 1}
                        value={formulaStep}
                        onChange={(e) =>
                            onFormulaStepChange(Number(e.target.value))
                        }
                    />

                    <div className="range-labels">
                        <span>START</span>
                        <span>{trace.length} ITERATIONS</span>
                        <span>END</span>
                    </div>
                </div>

                {/* CURRENT ALGORITHM DATA */}

                {currentStep && (
                    <>
                        <div className="decision-data">
                            <div className="decision-value">
                                <span>CURRENT X</span>
                                <strong>{currentStep.x}</strong>
                            </div>

                            <div className="decision-value">
                                <span>CURRENT Y</span>
                                <strong>{currentStep.y}</strong>
                            </div>

                            <div className="decision-value">
                                <span>PARAMETER P</span>
                                <strong>{currentStep.p}</strong>
                            </div>

                            <div className="decision-value move-value">
                                <span>NEXT MOVE</span>
                                <strong>{currentStep.move}</strong>
                            </div>
                        </div>

                        {/* CALCULATION TRACE */}

                        <div className="calculation-box">
                            <div className="calculation-title">
                                <span>CALCULATION TRACE</span>

                                <span>ITERATION {currentStep.iteration}</span>
                            </div>

                            <div className="calculation-content">
                                <div>
                                    <span>CONDITION</span>

                                    <strong>
                                        {currentStep.p < 0 ? "p < 0" : "p ≥ 0"}
                                    </strong>
                                </div>

                                <div>
                                    <span>SELECTED MOVE</span>
                                    <strong>{currentStep.move}</strong>
                                </div>

                                <div>
                                    <span>NEW COORDINATE</span>

                                    <strong>
                                        ({currentStep.nextX},{" "}
                                        {currentStep.nextY})
                                    </strong>
                                </div>

                                <div>
                                    <span>NEW PARAMETER</span>
                                    <strong>{currentStep.nextP}</strong>
                                </div>
                            </div>

                            {/* EXPLANATION */}

                            <div className="calculation-explanation">
                                {currentStep.move === "E" ? (
                                    <>
                                        Karena pₖ kurang dari nol, algoritma
                                        memilih arah E. Nilai x bertambah satu,
                                        sedangkan y tetap.
                                        <div className="calculation-equation">
                                            pₖ₊₁ = {currentStep.p}
                                            {" + 2("}
                                            {currentStep.nextX}
                                            {") + 1 = "}
                                            {currentStep.nextP}
                                        </div>
                                    </>
                                ) : (
                                    <>
                                        Karena pₖ sama dengan atau lebih besar
                                        dari nol, algoritma memilih arah SE.
                                        Nilai x bertambah satu dan y berkurang
                                        satu.
                                        <div className="calculation-equation">
                                            pₖ₊₁ = {currentStep.p}
                                            {" + 2("}
                                            {currentStep.nextX}
                                            {" − "}
                                            {currentStep.nextY}
                                            {") + 1 = "}
                                            {currentStep.nextP}
                                        </div>
                                    </>
                                )}
                            </div>
                        </div>
                    </>
                )}
            </div>

            {/* EIGHT-WAY SYMMETRY */}

            <div className="symmetry-panel">
                <div>
                    <span>07 / SYMMETRY SYSTEM</span>

                    <h3>
                        ONE POINT.
                        <br />
                        EIGHT DIRECTIONS.
                    </h3>
                </div>

                <div className="symmetry-coordinates">
                    <code>(+x, −y)</code>
                    <code>(+y, −x)</code>

                    <code>(+y, +x)</code>
                    <code>(+x, +y)</code>

                    <code>(−x, +y)</code>
                    <code>(−y, +x)</code>

                    <code>(−y, −x)</code>
                    <code>(−x, −y)</code>
                </div>
            </div>
        </section>
    );
}

export default MathLab;
