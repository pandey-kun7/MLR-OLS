import { addScaledRow, augmentMatrix, buildIdentityMatrix, findPivotRow, scaleRow, splitAugmentedMatrix, swapRows } from "./GaussEliminationUtils.js";
import matMul from "./MatrixMult.js";

export default function matInverse(A){
    if(A.length!==A[0].length){
        throw new Error("Not a sqaure matrix");
        return;
    }

    const n = A.length;

    let I = buildIdentityMatrix(n);

    let Aug = augmentMatrix(A,I);

    for(let col = 0 ; col < n ; col++){
        let pivotRow = findPivotRow(Aug,col,col);

        if(pivotRow===-1){
            throw new Error("Not possible")
            return null;
        }

        if(pivotRow !== col){
            swapRows(Aug,col,pivotRow);
        }

        let pivot = Aug[col][col];

        Aug[col] = scaleRow(Aug[col],1/pivot);

        for(let row = 0 ; row < n ; row++){
            if(row===col){
                continue;
            }else{
                Aug = addScaledRow(Aug,row,col,-Aug[row][col]);
            }

        }
    }

    return splitAugmentedMatrix(Aug);

}


// let A = [
//     [2,1],
//     [5,3],
// ];

// console.log("==================Main Matrix==================");
// for(let i = 0 ; i < A.length ; i++){
//     console.log(A[i]);
// }

// let inv = matInverse(A);
// console.log("==================Inverse Matrix==================");
// for(let i = 0 ; i < inv.length ; i++){
//     console.log(inv[i]);
// }

// console.log("================== A * A(-1) ==================");
// const identity = matMul(A,inv);
// for(let i = 0 ; i < identity.length ; i++){
//     console.log(identity[i]);
// }