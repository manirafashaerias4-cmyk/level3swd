// array of 5 numbers ,print all valeus wit loop,max ,min and sum
let arr = [5, 10, 15, 20, 25];
// print all values with loop
for (let i = 0; i < arr.length; i++) {
    console.log(arr[i]);
}
// find max
let max = arr[0];
for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) {
        max = arr[i];
    }   
}console.log("Max: " + max);
// find min
let min = arr[0];
for (let i = 1; i < arr.length; i++) {
    if (arr[i] < min) {
        min = arr[i];
    }
}console.log("Min: " + min);
// find sum
let sum = 0;
for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
}console.log("Sum: " + sum);    
