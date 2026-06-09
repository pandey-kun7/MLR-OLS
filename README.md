# MLR-OLS with Gaussian Elimination

![Project Image](./image.png)

## Overview
This project implements **Multiple Linear Regression (MLR)** using the **Ordinary Least Squares (OLS)** method from scratch in JavaScript. The implementation focuses on the mathematical foundations of OLS, specifically solving the normal equation to find the optimal coefficients (beta) for a given dataset.

The core formula used for calculating the coefficients is:
$$\beta = (X^T X)^{-1} X^T Y$$

To perform the matrix inversion required by this formula, the project employs the **Gaussian Elimination** (Gauss-Jordan) method.

## Features
- Manual implementation of matrix operations (Multiplication, Transposition).
- Matrix Inversion using Gauss-Jordan Elimination.
- Data parsing from a text file.
- Prediction and error calculation (Mean Absolute Percentage Error).

## File Structure and Functions

### `main.js`
The entry point of the application. It orchestrates the entire flow:
- Reads and parses data from `data.txt`.
- Separates features ($X$) and target values ($Y$).
- Computes $\beta$ coefficients using the OLS formula.
- Generates predictions for the input data.
- Calculates and logs the average error percentage.

### `GaussEliminationUtils.js`
Contains utility functions for performing row operations and matrix manipulations required for Gaussian Elimination:
- `swapRows(A, row1, row2)`: Swaps two rows in a matrix.
- `scaleRow(row, n)`: Multiplies all elements in a row by a scalar $n$.
- `addScaledRow(A, targetRow, sourceRow, factor)`: Adds a scaled version of the source row to the target row.
- `findPivotRow(A, startRow, col)`: Searches for a non-zero pivot element in a column.
- `buildIdentityMatrix(n)`: Generates an $n \times n$ identity matrix.
- `augmentMatrix(A, B)`: Concatenates matrix $B$ to the right of matrix $A$.
- `splitAugmentedMatrix(A)`: Extracts the right half of an augmented matrix (used to retrieve the inverse).

### `MatrixInverse.js`
- `matInverse(A)`: Implements the Gauss-Jordan elimination algorithm to find the inverse of a square matrix. It uses the utilities from `GaussEliminationUtils.js`.

### `MatrixMult.js`
- `matMul(A, B)`: Performs standard matrix multiplication between two matrices $A$ and $B$. Includes dimension validation.

### `TransposeMatrix.js`
- `matTrans(A)`: Computes the transpose of a given matrix $A$.

### `data.txt`
- Contains the raw dataset in CSV-like format, where the last column is the dependent variable ($Y$) and the preceding columns are independent variables ($X$).

## How it Works
1. **Data Loading**: The script reads `data.txt` and converts the text into numeric matrices.
2. **Matrix Operations**: It computes $X^T$, then $X^T X$, and finally the inverse $(X^T X)^{-1}$.
3. **Coefficient Calculation**: Multiplies the inverse by $X^T$ and then by $Y$ to get the $\beta$ vector.
4. **Evaluation**: Uses the $\beta$ coefficients to predict $Y$ values from $X$ and compares them to the actual $Y$ values to determine the model's accuracy.
