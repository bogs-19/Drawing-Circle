import { MAG_SIZE } from "../utils/pixelRenderer";

function PixelMagnifier({
    magnifierRef,
    visualMode,
    focusDisplay,
    showMagnifier,
    onToggle,
}) {
    const legendItems =
        visualMode === "orbit"
            ? [
                  {
                      label: "Base circle",
                      color: "#4E3C5B",
                  },
                  {
                      label: "Motion trail",
                      gradient:
                          "linear-gradient(90deg, #FF2D78, #FF80B0, #FFFFFF)",
                  },
                  {
                      label: "Focus pixel",
                      color: "#D8FF32",
                  },
                  {
                      label: "Empty pixel",
                      color: "#1D1527",
                  },
              ]
            : [
                  {
                      label: "Constructed pixel",
                      color: "#FF39A8",
                  },
                  {
                      label: "Current pixel",
                      color: "#D8FF32",
                  },
                  {
                      label: "Unconstructed pixel",
                      color: "#1D1527",
                  },
              ];

    return (
        <div className="magnifier-card">
            <div className="magnifier-header">
                <div>
                    <span>04 / PIXEL INSPECTOR</span>
                    <h3>ZOOM INTO THE PIXELS.</h3>
                </div>

                <button className="magnifier-toggle" onClick={onToggle}>
                    {showMagnifier ? "HIDE INSPECTOR" : "SHOW INSPECTOR"}
                </button>
            </div>

            {showMagnifier && (
                <div className="magnifier-content">
                    <div className="magnifier-canvas-wrap">
                        <canvas
                            ref={magnifierRef}
                            width={MAG_SIZE}
                            height={MAG_SIZE}
                            aria-label="Magnified source pixels"
                        />
                    </div>

                    <div className="magnifier-info">
                        <div className="magnifier-coordinate">
                            <span>FOCUS PIXEL</span>

                            <strong>
                                ({focusDisplay.x}, {focusDisplay.y})
                            </strong>
                        </div>

                        <div className="magnifier-coordinate">
                            <span>ZOOM LEVEL</span>
                            <strong>12X</strong>
                        </div>

                        {/* DYNAMIC COLOR LEGEND */}

                        <div className="pixel-legend">
                            {legendItems.map((item) => (
                                <div key={item.label}>
                                    <span
                                        style={{
                                            background:
                                                item.gradient || item.color,
                                        }}
                                    />

                                    <small>{item.label}</small>
                                </div>
                            ))}
                        </div>

                        <p>
                            Each enlarged cell represents one actual pixel from
                            the original rasterization canvas.
                        </p>
                    </div>
                </div>
            )}
        </div>
    );
}

export default PixelMagnifier;
