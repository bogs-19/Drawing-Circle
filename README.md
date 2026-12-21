# NEON ORBIT - Circle Algorithm

An interactive computer graphics project that demonstrates circle rasterization using the **Midpoint Circle Algorithm**.

## About the Project

NEON ORBIT is an educational visualization application designed to demonstrate how a mathematical circle is converted into pixels on a raster display.

The project uses an interactive interface with real-time animation, pixel inspection, and mathematical explanations.

## Features

- **Neon Orbit:** Animated circle visualization.
- **Circle Construction:** Step-by-step circle rasterization.
- **Midpoint Circle Algorithm:** Integer-based circle drawing without sine or cosine.
- **Eight-Way Symmetry:** Generates eight symmetrical points from one calculated coordinate.
- **Pixel Inspector:** Magnifies individual raster pixels.
- **Interactive Controls:** Radius, animation speed, pause, and reset.
- **Mathematical Breakdown:** Decision parameters and algorithm calculations.

## Algorithm

The project implements the Midpoint Circle Algorithm.

Initial decision parameter:

\[
p_0 = 1-r
\]

The algorithm calculates one octant and reflects the coordinates into the other seven octants using eight-way symmetry.

No trigonometric functions (sin and cos) are used to generate circle coordinates.

## Technologies

- React
- JavaScript
- HTML5 Canvas
- CSS
- Vite

## Installation

Clone the repository:

```bash
git clone https://github.com/USERNAME/neon-orbit-circle-algorithm.git
```

Enter the project directory:

```bash
cd neon-orbit-circle-algorithm
```

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

## Project Purpose

This project was developed as an implementation assignment for Computer Graphics, focusing on circle drawing algorithms, rasterization, and animation.

---

**NEON ORBIT — NO SIN. NO COS. JUST ALGORITHMS.**
