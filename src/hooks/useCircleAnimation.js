import { useEffect, useRef, useState } from "react";

import { plotPixel, renderMagnifier, MAG_SIZE } from "../utils/pixelRenderer";

const CANVAS_SIZE = 640;

// ==========================================
// CUSTOM HOOK: CIRCLE ANIMATION
// ==========================================

export function useCircleAnimation({
    points,
    radius,
    speed,
    playing,
    visualMode,
    showMagnifier,
}) {
    // Canvas references
    const canvasRef = useRef(null);
    const magnifierRef = useRef(null);

    // Animation references
    const phaseRef = useRef(0);
    const buildIndexRef = useRef(0);

    // Construction hold counter
    const [buildProgress, setBuildProgress] = useState(0);

    // Current focus coordinates
    const [focusDisplay, setFocusDisplay] = useState({
        x: CANVAS_SIZE / 2,
        y: CANVAS_SIZE / 2 - radius,
    });

    // ======================================
    // 1. RESET WHEN SETTINGS CHANGE
    // ======================================

    useEffect(() => {
        phaseRef.current = 0;
        buildIndexRef.current = 0;

        setBuildProgress(0);

        setFocusDisplay({
            x: CANVAS_SIZE / 2,
            y: CANVAS_SIZE / 2 - radius,
        });
    }, [radius, visualMode]);

    // ======================================
    // 2. RESET ANIMATION
    // ======================================

    function resetAnimation() {
        phaseRef.current = 0;
        buildIndexRef.current = 0;

        setBuildProgress(0);
    }

    // ======================================
    // 3. MAIN ANIMATION ENGINE
    // ======================================

    useEffect(() => {
        const canvas = canvasRef.current;

        if (!canvas || points.length === 0) {
            return;
        }

        const ctx = canvas.getContext("2d");

        if (!ctx) return;

        // Main canvas image
        const imageData = ctx.createImageData(CANVAS_SIZE, CANVAS_SIZE);

        // ==================================
        // MAGNIFIER CANVAS
        // ==================================

        const magCanvas = magnifierRef.current;

        const magCtx =
            showMagnifier && magCanvas ? magCanvas.getContext("2d") : null;

        const magData = magCtx
            ? magCtx.createImageData(MAG_SIZE, MAG_SIZE)
            : null;

        const total = points.length;

        phaseRef.current %= total;

        let animationFrame;
        let frameCount = 0;
        let holdFrames = 0;

        // ==================================
        // 4. DRAW FRAME
        // ==================================

        function draw() {
            imageData.data.fill(0);

            // Initial focus point
            let focus = points[0];

            // ==================================
            // MODE A: NEON ORBIT
            // ==================================

            if (visualMode === "orbit") {
                // Base circle
                for (const [x, y] of points) {
                    plotPixel(imageData, x, y, 78, 60, 91);
                }

                const head = Math.floor(phaseRef.current) % total;

                const trailLength = Math.min(100, total - 1);

                // Motion trail
                for (let i = trailLength; i >= 0; i--) {
                    const index = (head - i + total) % total;

                    const [x, y] = points[index];

                    const intensity = 1 - i / Math.max(1, trailLength);

                    plotPixel(
                        imageData,
                        x,
                        y,
                        255,
                        Math.round(45 + 210 * intensity),
                        Math.round(120 + 135 * intensity),
                    );
                }

                // Focus pixel
                focus = points[head];

                plotPixel(imageData, focus[0], focus[1], 216, 255, 50);

                // Advance animation
                if (playing) {
                    phaseRef.current = (phaseRef.current + speed) % total;
                }
            }

            // ==================================
            // MODE B: CIRCLE CONSTRUCTION
            // ==================================
            else if (visualMode === "construction") {
                const visible = Math.min(
                    total,
                    Math.floor(buildIndexRef.current),
                );

                // Draw constructed pixels
                for (let i = 0; i < visible; i++) {
                    const [x, y] = points[i];

                    plotPixel(imageData, x, y, 255, 57, 168);
                }

                // Highlight current point
                if (visible > 0) {
                    focus = points[visible - 1];

                    plotPixel(imageData, focus[0], focus[1], 216, 255, 50);
                }

                // Update construction
                if (playing) {
                    if (buildIndexRef.current < total) {
                        buildIndexRef.current = Math.min(
                            total,
                            buildIndexRef.current + speed,
                        );
                    } else {
                        holdFrames++;

                        // Restart after circle is complete
                        if (holdFrames >= 90) {
                            buildIndexRef.current = 0;
                            holdFrames = 0;
                        }
                    }
                }
            }

            // ==================================
            // 5. DRAW MAIN CANVAS
            // ==================================

            ctx.putImageData(imageData, 0, 0);

            // ==================================
            // 6. DRAW PIXEL MAGNIFIER
            // ==================================

            if (magCtx && magData) {
                renderMagnifier(imageData, magData, focus);

                magCtx.putImageData(magData, 0, 0);
            }

            // ==================================
            // 7. UPDATE LIVE INFORMATION
            // ==================================

            if (frameCount % 6 === 0) {
                setFocusDisplay({
                    x: focus[0],
                    y: focus[1],
                });

                if (visualMode === "construction") {
                    setBuildProgress(
                        Math.min(total, Math.floor(buildIndexRef.current)),
                    );
                }
            }

            frameCount++;

            // Request the next frame
            animationFrame = requestAnimationFrame(draw);
        }

        // Start animation
        animationFrame = requestAnimationFrame(draw);

        // Cleanup when component changes or unmounts
        return () => {
            cancelAnimationFrame(animationFrame);
        };
    }, [points, speed, playing, visualMode, showMagnifier]);

    // ======================================
    // 8. RETURN DATA TO APP
    // ======================================

    return {
        canvasRef,
        magnifierRef,
        buildProgress,
        focusDisplay,
        resetAnimation,
    };
}
