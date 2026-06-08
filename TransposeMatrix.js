export default function matTrans(A){
    let trans_A = [];
    let rows_A = A.length;
    let cols_A = A[0].length;

    for(let i = 0 ; i < cols_A ; i++ ){
        let row_trans_A =[];
        for(let j = 0 ; j < rows_A ; j++){
            row_trans_A.push(A[j][i]);
        }
        trans_A.push(row_trans_A);
    }

    // console.log(trans_A);

    return trans_A;
}

// let A = [
//   [1,2,3],
//   [4,5,6]  
// ]

// matTrans(A);