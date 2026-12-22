# BinaryLab — Booth's Algorithm Visualizer

An interactive, browser-based simulator that demonstrates **Booth's Multiplication Algorithm** for signed binary multiplication using **two's complement** representation.

BinaryLab is a Computer Architecture project built with HTML, CSS, and vanilla JavaScript. It lets learners follow the algorithm cycle by cycle and inspect how the registers change during each operation.

## Features

- Enter a signed multiplicand (`M`) and multiplier (`Q`).
- Select the bit width: 4, 5, 6, or 8 bits.
- Validate inputs against the selected two's complement range.
- Visualize the `A`, `Q`, and `Q-1` registers.
- Step through the calculation with **Next step** and **Back** controls.
- Use **Show all** to display every calculation step.
- Reset and run another multiplication.
- View an explanation of the algorithm, its decision table, and its workflow.
- Responsive layout with light and dark color-scheme support.

## How Booth's Algorithm Works

At each cycle, the simulator checks the pair `Q0 Q-1`:

| Q0 | Q-1 | Operation |
|:--:|:---:|---|
| 0 | 0 | No operation |
| 0 | 1 | `A = A + M` |
| 1 | 0 | `A = A - M` |
| 1 | 1 | No operation |

After the selected operation, an arithmetic right shift is performed across `A`, `Q`, and `Q-1`. The process repeats for the selected number of bits.

## Run Locally

No installation, package manager, or build step is required.

1. Download or clone this repository.
2. Keep `index.html`, `style.css`, and `script.js` in the same folder.
3. Open `index.html` in a modern web browser.
4. Enter the two signed numbers, choose the bit width, and click **Load**.

## Example

With the default inputs:

- Multiplicand (`M`): `-7`
- Multiplier (`Q`): `3`
- Bit width (`n`): `5`

The expected decimal product is:

```text
-7 × 3 = -21
```

Use **Next step** to inspect each operation and register update.

## Project Structure

```text
BinaryLab-Booths-Algorithm-Visualizer/
├── index.html   # User interface and algorithm explanation
├── style.css    # Layout, colors, and responsive styling
├── script.js    # Booth's algorithm and step-by-step simulation
└── README.md    # Project documentation
```

## Technologies Used

- **HTML5** — page structure
- **CSS3** — styling and responsive layout
- **JavaScript (Vanilla)** — algorithm implementation and interactive simulation

## Learning Objectives

- Understand signed binary multiplication.
- Explore two's complement representation.
- Learn how the `A`, `Q`, and `Q-1` registers interact.
- Trace addition, subtraction, and arithmetic right-shift operations.
- Observe the intermediate states of Booth's algorithm.

## Limitations

- The simulator supports the bit widths provided in the interface: 4, 5, 6, and 8.
- Inputs must be whole numbers within the signed range for the selected bit width.
- The project runs entirely in the browser and does not store calculation history.

## Contributors

Add your team members' names and student IDs here if this is a group project.

## License

This project is provided for educational and academic use. Add a license (for example, MIT) if you want to explicitly define permissions for reuse and distribution.
