
/**
 * Midpoint Circle Algorithm
 *
 * Menghasilkan koordinat piksel lingkaran
 * menggunakan parameter keputusan integer
 * dan simetri delapan arah.
 */

export function buildCircleData(radius, cx, cy) {
    let x = 0;
    let y = radius;

    // Parameter keputusan awal
    let p = 1 - radius;

    const octant = [];
    const trace = [];

    // ==================================
    // 1. MENGHITUNG SATU OKTAN
    // ==================================

    while (x <= y) {
        const oldX = x;
        const oldY = y;
        const oldP = p;

        octant.push([x, y]);

        x += 1;

        let move;

        if (oldP < 0) {
            // Pilihan East
            move = "E";

            p = oldP + 2 * x + 1;
        } else {
            // Pilihan South-East
            move = "SE";

            y -= 1;

            p = oldP + 2 * (x - y) + 1;
        }

        // Menyimpan proses perhitungan
        trace.push({
            iteration: trace.length,
            x: oldX,
            y: oldY,
            p: oldP,
            move,
            nextX: x,
            nextY: y,
            nextP: p
        });
    }


    // ==================================
    // 2. SIMETRI DELAPAN ARAH
    // ==================================

    const reversed = [...octant].reverse();

    const segments = [
        octant.map(([x, y]) => [cx + x, cy - y]),

        reversed.map(([x, y]) => [cx + y, cy - x]),

        octant.map(([x, y]) => [cx + y, cy + x]),

        reversed.map(([x, y]) => [cx + x, cy + y]),

        octant.map(([x, y]) => [cx - x, cy + y]),

        reversed.map(([x, y]) => [cx - y, cy + x]),

        octant.map(([x, y]) => [cx - y, cy - x]),

        reversed.map(([x, y]) => [cx - x, cy - y])
    ];


    // ==================================
    // 3. MENGGABUNGKAN TITIK
    // ==================================

    const points = [];
    const visited = new Set();

    for (const segment of segments) {
        for (const point of segment) {
            const key = `${point[0]},${point[1]}`;

            // Menghindari titik duplikat
            if (!visited.has(key)) {
                visited.add(key);
                points.push(point);
            }
        }
    }

    return {
        points,
        trace
    };
}
