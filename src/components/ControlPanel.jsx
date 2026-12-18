function ControlPanel({
    radius,
    speed,
    playing,
    pointsCount,
    onRadiusChange,
    onSpeedChange,
    onTogglePlay,
    onReset,
}) {
    return (
        <aside className="control-side">
            {/* MAIN CONTROL CARD */}

            <div className="control-card">
                <div className="control-header">
                    <span>03 / CONTROL ROOM</span>
                    <span>✳</span>
                </div>

                <h2>
                    MAKE IT
                    <br />
                    MOVE!
                </h2>

                {/* STATISTICS */}

                <div className="metric-row">
                    <div className="metric">
                        <span>RADIUS</span>
                        <strong>{radius}</strong>
                    </div>

                    <div className="metric metric-pink">
                        <span>PIXELS</span>
                        <strong>{pointsCount}</strong>
                    </div>
                </div>

                {/* RADIUS CONTROL */}

                <div className="slider-control">
                    <div>
                        <label>RADIUS SIZE</label>
                        <strong>{radius} PX</strong>
                    </div>

                    <input
                        type="range"
                        min="90"
                        max="245"
                        step="5"
                        value={radius}
                        onChange={(e) => onRadiusChange(Number(e.target.value))}
                    />
                </div>

                {/* SPEED CONTROL */}

                <div className="slider-control">
                    <div>
                        <label>ANIMATION SPEED</label>
                        <strong>{speed}X</strong>
                    </div>

                    <input
                        type="range"
                        min="1"
                        max="8"
                        step="1"
                        value={speed}
                        onChange={(e) => onSpeedChange(Number(e.target.value))}
                    />
                </div>

                {/* PLAY AND RESET */}

                <div className="action-buttons">
                    <button className="play-button" onClick={onTogglePlay}>
                        {playing ? "Ⅱ PAUSE" : "▶ RESUME"}
                    </button>

                    <button className="reset-button" onClick={onReset}>
                        ↺ RESET
                    </button>
                </div>
            </div>

            {/* STICKER */}

            <div className="sticker-card">
                <span>NO</span>
                <strong>TRIGONOMETRY</strong>
                <span>NEEDED!</span>
            </div>

            {/* INFORMATION */}

            <div className="side-note">
                <span>THE RULE</span>

                <p>
                    Calculate one octant. Reflect seven more. Repeat until the
                    circle is complete.
                </p>
            </div>
        </aside>
    );
}

export default ControlPanel;
