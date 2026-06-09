export function swapRows(A, rowPosition1, rowPosition2) {
    let row1 = A[rowPosition1];
    let row2 = A[rowPosition2];

    A[rowPosition1] = row2;
    A[rowPosition2] = row1;

    return A;
}

export function scaleRow(row, n) {
    let newRow = [];
    row.forEach((val) => {
        newRow.push(val * n);
    })

    return newRow;
}

export function addScaledRow(A, targetRow, sourceRow, factor) {
    const rowSize = A[targetRow].length;

    const addRow = scaleRow(A[sourceRow], factor);

    for (let i = 0; i < rowSize; i++) {
        A[targetRow][i] += addRow[i];
    }

    return A;
}

export function findPivotRow(A, startRow, col) {
    let rowCount = A.length
    for (let i = startRow; i < rowCount; i++) {
        if (A[i][col] != 0) {
            return i;
        }
    }
    return -1 ;
}

export function buildIdentityMatrix(n) {
    let IdentityMatrix = [];
    for (let i = 0; i < n; i++) {
        let row = [];
        for (let j = 0; j < n; j++) {
            if (i == j) {
                row.push(1);
            } else {
                row.push(0);
            }
        }
        IdentityMatrix.push(row);
    }

    return IdentityMatrix;
}


export function augmentMatrices(A, B) {
    return A.map((row, i) => [...row, ...B[i]]);
}

export function splitAugmentedMatrix(A) {
    let startColIndex = A[0].length / 2;

    let SplittedMatrix = [];
    const rowSize = A[0].length;
    for (let i = 0; i < A.length; i++) {
        let SplittedMatrixRow = []
        for (let j = startColIndex; j < rowSize; j++) {
            SplittedMatrixRow.push(A[i][j])
        }
        SplittedMatrix.push(SplittedMatrixRow);
    }

    return SplittedMatrix;
}
