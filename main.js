import fs from "fs"
import matInverse from "./MatrixInverse.js";
import matMul from "./MatrixMult.js";
import matTrans from "./TransposeMatrix.js";

const rawData = fs.readFileSync("./data.txt","utf-8");
const featuresAndValues = rawData.split("\r\n");

let feature = [];

for(const val of featuresAndValues){
    let arr =[]
arr.push(val)
    feature.push(arr);
}

// console.log(feature)

let individuals = [];

for(const val of feature){
    individuals.push(val[0].split(","))
}

// console.log(individuals)

let x = [];

for(const val of individuals){
    let arr = [];
    for(let i = 0 ; i < val.length -1 ; i++){
        arr.push(Number(val[i]));
    }
    x.push(arr)
}

// console.log(x)

let y = [];

for(const val of individuals){
    let arr = [];
    for(let i = val.length -1 ; i < val.length; i++){
        arr.push(Number(val[i]));
    }
    y.push(arr)
}

// console.log(y)

let beta = matMul(matInverse(matMul(matTrans(x),x)),matMul(matTrans(x),y));

console.log(beta)

let predictions = [];

for(let j = 0 ; j < x.length ; j++){
    let ans = 0;
    for(let i = 0 ; i < beta.length ; i++){
    ans+=(beta[i]*x[j][i]);
    }
    predictions.push(ans)
}

console.log(predictions)

let errorMargins = 0;

for(let i = 0 ; i < predictions.length ; i++){
    errorMargins += (Math.abs(predictions[i]-y[i][0])/y[i][0]);
}

console.log(100*(errorMargins/predictions.length))