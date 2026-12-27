# 3D Geometry Calculator - Rigid Motions in R<sup>3</sup>

Interactive web-based calculator for computing and classifying 3D affine rigid motions (isometries). Built during the study of Linear Geometry class, as a support tool for it.

**Live Demo:** [View on GitHub Pages](https://Garfa9909.github.io/geometry-calculator/)

---

## Features

### Calculate Transformations
Generates the exact affine transformation f(x, y, z) = o + M(x, y, z) for:
- **Glide reflection across a plane** (or pure reflection when the translation vector is (0, 0, 0)).
- **Screw motion** (or pure rotation when the translation vector is (0, 0, 0)).
- **Rotational symmetry** defined by a rotation axis, intersection point with the perpendicular plane, angle, and orientation.

### Classify Rigid Motions
Takes any 3x3 matrix M and translation vector o, verifies orthogonality, computes fixed points/ranks via Gaussian elimination (RREF) and QR decomposition, and automatically classifies the isometry into:
- Identity
- Translation
- Reflection across a plane
- Glide reflection
- Rotation about a line
- Screw motion
- Point reflection (central inversion)
- Rotational symmetry

In the **Classify** tab, you can type expressions like `sqrt(2)/2`, `-sqrt(3)/2`, or `1/3` directly into the matrix inputs.

---

## Tech Stack
- **HTML5 / CSS3**
- **JavaScript**
- **[MathJS](https://mathjs.org/) & [Numeric.js](http://www.numericjs.com/)** - Matrix operations, cross products, and eigenvalue/eigenvector decomposition.
