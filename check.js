let num = 45;
if (num > 0){
if (num%2 == 0){
console.log("The number is positive and even");
}else{
console.log("The number is positive and odd");
}
}else if (num < 0){
if (num%2 == 0){
console.log("The number is negative and even");
}else{
console.log("The number is negative and odd");
}
};
//while loop 2_20 and ccoose the number is even 
let i = 2;
while (i <= 20) {
    if (i % 2 == 0) {console.log(i + " is even");
    } /*else {
        console.log(i + " is odd");
    }*/
    i++;
}
//multiplication table of 7
let number = 7;
console.log("Multiplication Table of " + number);
for (z = 1; z <= 10; z++) {
    console.log(number + " x " + z + " = " + (number * z));
}