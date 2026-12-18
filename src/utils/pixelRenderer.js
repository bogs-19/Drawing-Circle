/**
 * Pixel Renderer
 *
 * Berisi fungsi untuk menulis piksel
 * dan memperbesar area rasterisasi.
 */

export const MAG_CELL = 12;
export const MAG_SIDE = 21;
export const MAG_SIZE = MAG_CELL * MAG_SIDE;

// ==================================
// 1. MENULIS SATU PIKSEL
// ==================================

export function plotPixel(imageData, x, y, r, g, b, a = 255) {
    if (x < 0 || x >= imageData.width || y < 0 || y >= imageData.height) {
        return;
    }

    const index = (y * imageData.width + x) * 4;

    imageData.data[index] = r;
    imageData.data[index + 1] = g;
    imageData.data[index + 2] = b;
    imageData.data[index + 3] = a;
}

// ==================================
// 2. PIXEL MAGNIFIER
// ==================================

export function renderMagnifier(sourceData, targetData, focus) {
    const center = Math.floor(MAG_SIDE / 2);

    targetData.data.fill(0);

    const gridColor = [100, 78, 115];
    const emptyColor = [29, 21, 39];

    for (let row = 0; row < MAG_SIDE; row++) {
        for (let col = 0; col < MAG_SIDE; col++) {
            const sourceX = Math.round(focus[0]) + col - center;

            const sourceY = Math.round(focus[1]) + row - center;

            let color = emptyColor;

            // Membaca warna piksel asli
            if (
                sourceX >= 0 &&
                sourceX < sourceData.width &&
                sourceY >= 0 &&
                sourceY < sourceData.height
            ) {
                const sourceIndex = (sourceY * sourceData.width + sourceX) * 4;

                const alpha = sourceData.data[sourceIndex + 3];

                if (alpha > 0) {
                    color = [
                        sourceData.data[sourceIndex],
                        sourceData.data[sourceIndex + 1],
                        sourceData.data[sourceIndex + 2],
                    ];
                }
            }

            const startX = col * MAG_CELL;
            const startY = row * MAG_CELL;

            // Memperbesar satu piksel menjadi 12x12
            for (let py = 1; py < MAG_CELL - 1; py++) {
                for (let px = 1; px < MAG_CELL - 1; px++) {
                    plotPixel(
                        targetData,
                        startX + px,
                        startY + py,
                        color[0],
                        color[1],
                        color[2],
                    );
                }
            }

            // Membentuk grid pembatas
            for (let i = 0; i < MAG_CELL; i++) {
                plotPixel(targetData, startX + i, startY, ...gridColor);

                plotPixel(
                    targetData,
                    startX + i,
                    startY + MAG_CELL - 1,
                    ...gridColor,
                );

                plotPixel(targetData, startX, startY + i, ...gridColor);

                plotPixel(
                    targetData,
                    startX + MAG_CELL - 1,
                    startY + i,
                    ...gridColor,
                );
            }

            // Border fokus berwarna lime
            if (row === center && col === center) {
                for (let i = 0; i < MAG_CELL; i++) {
                    plotPixel(targetData, startX + i, startY, 216, 255, 50);

                    plotPixel(
                        targetData,
                        startX + i,
                        startY + MAG_CELL - 1,
                        216,
                        255,
                        50,
                    );

                    plotPixel(targetData, startX, startY + i, 216, 255, 50);

                    plotPixel(
                        targetData,
                        startX + MAG_CELL - 1,
                        startY + i,
                        216,
                        255,
                        50,
                    );
                }
            }
        }
    }
}
