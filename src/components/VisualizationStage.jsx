import PixelMagnifier from "./PixelMagnifier";

const CANVAS_SIZE = 640;

function VisualizationStage({
    canvasRef,
    magnifierRef,
    visualMode,
    onModeChange,
    playing,
    radius,
    pointsCount,
    buildProgress,
    focusDisplay,
    showMagnifier,
    onToggleMagnifier,
}) {
    const progressPercent = Math.round(
        (buildProgress / Math.max(1, pointsCount)) * 100,
    );

    return (
        <div className="stage-card">
            {/* STAGE HEADER */}

            <div className="stage-heading">
                <div>
                    <span className="micro-label">02 / LIVE RASTERIZATION</span>

                    <h2>THE ORBIT MACHINE</h2>
                </div>

                <span className="stage-tag">
                    {playing ? "● RUNNING" : "Ⅱ PAUSED"}
                </span>
            </div>

            {/* MODE SELECTOR */}

            <div className="mode-switch">
                <button
                    className={
                        visualMode === "orbit"
                            ? "mode-button active"
                            : "mode-button"
                    }
                    onClick={() => onModeChange("orbit")}
                >
                    01 / NEON ORBIT
                </button>

                <button
                    className={
                        visualMode === "construction"
                            ? "mode-button active"
                            : "mode-button"
                    }
                    onClick={() => onModeChange("construction")}
                >
                    02 / CIRCLE CONSTRUCTION
                </button>
            </div>

            {/* MAIN CANVAS */}

            <div className="canvas-frame">
                <div className="canvas-top-label">
                    FIG. 001 — MIDPOINT CIRCLE
                </div>

                <canvas
                    ref={canvasRef}
                    width={CANVAS_SIZE}
                    height={CANVAS_SIZE}
                    aria-label="Animated pixel circle"
                />

                <div className="canvas-bottom-label">
                    8-WAY SYMMETRY / INTEGER BASED
                </div>
            </div>

            {/* LIVE STATISTICS */}

            <div className="stage-data">
                <div>
                    <span>ORIGIN</span>
                    <strong>(320, 320)</strong>
                </div>

                <div>
                    <span>RADIUS</span>
                    <strong>{radius} PX</strong>
                </div>

                <div>
                    <span>PIXELS</span>
                    <strong>{pointsCount}</strong>
                </div>
            </div>

            {/* CONSTRUCTION PROGRESS */}

            {visualMode === "construction" && (
                <div className="construction-progress">
                    <div className="progress-heading">
                        <span>CONSTRUCTION PROGRESS</span>
                        <strong>{progressPercent}%</strong>
                    </div>

                    <div className="progress-track">
                        <div
                            className="progress-fill"
                            style={{
                                width: `${progressPercent}%`,
                            }}
                        />
                    </div>

                    <div className="progress-footer">
                        <span>{buildProgress} PIXELS PLOTTED</span>

                        <span>{pointsCount} TOTAL PIXELS</span>
                    </div>
                </div>
            )}

            {/* PIXEL MAGNIFIER */}

            <PixelMagnifier
                magnifierRef={magnifierRef}
                visualMode={visualMode}
                focusDisplay={focusDisplay}
                showMagnifier={showMagnifier}
                onToggle={onToggleMagnifier}
            />
        </div>
    );
}

export default VisualizationStage;
