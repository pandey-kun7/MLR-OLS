export default function matMul(A,B){
    let rows_A = A.length;
    let cols_A = A[0].length;

    let rows_B = B.length;
    let cols_B = B[0].length;

    if(cols_A!==rows_B){
        throw new Error("Dimensions are not appropriate");
    }

    let C = [];

    for(let A_row = 0 ; A_row < rows_A ; A_row++){
        let row_i = [];
        for(let B_col = 0 ; B_col < cols_B ; B_col++ ){
            let C_val = 0;
            for(let i = 0 ; i < cols_A ; i++ ){
                C_val += A[A_row][i] * B[i][B_col];
            }
            row_i.push(C_val);
        }
        C.push(row_i);
    }

    // console.log(C);

    return C;

}

// let A = [
//   [34]
// ];

// let B = [
//   [5, 6],
//   [7, 8]
// ];

// matMul(A,B)