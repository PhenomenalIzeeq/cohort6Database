//named function exports

function add(a,b){
    return a+b;
}

function subtract(a,b){
    return a-b;
}

let multiply=(a,b)=>{
    return a*b;
}

let division=(a,b)=>{
    return a/b
}

module.exports={add,subtract,multiply, division}
