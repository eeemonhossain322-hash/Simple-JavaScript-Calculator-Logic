function calculatedSum(a, b) {
  a = +a;
  b = +b;
  if (Number.isNaN(a) || Number.isNaN(b)) {
    return "Error: Please provide valid numbers";
  } else {
    // return "Sorry";
    return a + b;
  }
}
function calculatedDiffer(a, b) {
    a = +a;
    b = +b;
    if (Number.isNaN(a) || Number.isNaN(b)){
        return "Error: Please provide valid numbers";
    } else{
        return a - b
    }
}
function calculatedMulti(a, b){
    a = +a;
    b = +b;
    if (Number.isNaN(a) || Number.isNaN(b)){
        return "Error: Please provide valid numbers";
    } else{
        return a * b;
    }
}
function calculatedDivided(a, b){
    a = +a;
    b = +b;
    if (Number.isNaN(a) || Number.isNaN(b)){
        return "Error: Please provide valid numbers";
    } else{
        if (b === 0){
          return "Sorry: Can't devided by zero."
        } else{
            return a / b;
        }
    }
}
console.log(calculatedDiffer("9", 8))

