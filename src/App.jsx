import { useMemo, useState } from "react";

import { buildCircleData } from "./algorithms/midpointCircle";
import { useCircleAnimation } from "./hooks/useCircleAnimation";

// Components
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import VisualizationStage from "./components/VisualizationStage";
import ControlPanel from "./components/ControlPanel";
import MathLab from "./components/MathLab";
import ProcessSection from "./components/ProcessSection";
import Footer from "./components/Footer";

import "./App.css";

const CANVAS_SIZE = 640;

// ==========================================
// MAIN APPLICATION
// ==========================================

function App() {
    // ======================================
    // 1. APPLICATION STATES
    // ======================================

    const [radius, setRadius] = useState(150);

    const [speed, setSpeed] = useState(3);

    const [playing, setPlaying] = useState(true);

    const [visualMode, setVisualMode] = useState("orbit");

    const [showMagnifier, setShowMagnifier] = useState(true);

    const [formulaStep, setFormulaStep] = useState(0);

    // ======================================
    // 2. GENERATE CIRCLE DATA
    // ======================================

    const circle = useMemo(() => {
        return buildCircleData(radius, CANVAS_SIZE / 2, CANVAS_SIZE / 2);
    }, [radius]);

    const points = circle.points;
    const trace = circle.trace;

    // ======================================
    // 3. CONNECT ANIMATION HOOK
    // ======================================

    const {
        canvasRef,
        magnifierRef,
        buildProgress,
        focusDisplay,
        resetAnimation,
    } = useCircleAnimation({
        points,
        radius,
        speed,
        playing,
        visualMode,
        showMagnifier,
    });

    // ======================================
    // 4. MODE CONTROL
    // ======================================

    function handleModeChange(mode) {
        setVisualMode(mode);

        setPlaying(true);
    }

    // ======================================
    // 5. MAIN UI
    // ======================================

    return (
        <main className="app-shell">
            {/* HEADER */}

            <Header />

            {/* HERO */}

            <HeroSection />

            {/* MAIN VISUALIZATION */}

            <section className="main-layout">
                <VisualizationStage
                    canvasRef={canvasRef}
                    magnifierRef={magnifierRef}
                    visualMode={visualMode}
                    onModeChange={handleModeChange}
                    playing={playing}
                    radius={radius}
                    pointsCount={points.length}
                    buildProgress={buildProgress}
                    focusDisplay={focusDisplay}
                    showMagnifier={showMagnifier}
                    onToggleMagnifier={() =>
                        setShowMagnifier((previous) => !previous)
                    }
                />

                {/* CONTROL PANEL */}

                <ControlPanel
                    radius={radius}
                    speed={speed}
                    playing={playing}
                    pointsCount={points.length}
                    onRadiusChange={setRadius}
                    onSpeedChange={setSpeed}
                    onTogglePlay={() => setPlaying((previous) => !previous)}
                    onReset={resetAnimation}
                />
            </section>

            {/* MATHEMATICS LAB */}

            <MathLab
                trace={trace}
                formulaStep={formulaStep}
                onFormulaStepChange={setFormulaStep}
            />

            {/* PROCESS TIMELINE */}

            <ProcessSection />

            {/* FOOTER */}

            <Footer />
        </main>
    );
}

export default App;
