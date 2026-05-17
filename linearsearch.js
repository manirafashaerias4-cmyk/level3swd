//linearsearch() to find name in ["Alice", "Bob", "Charlie", "Diana", ] return index if found else -1 to test with checking for "Charlie" and "Eve"
function linearSearch(arr, target) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === target) {
            return i; // Return the index if found
        }
    }
    return -1; // Return -1 if not found
}
let names = ["Alice", "Bob", "Charlie", "Diana"];
let target1 = "Charlie";
let target2 = "Eve";
let index1 = linearSearch(names, target1);
let index2 = linearSearch(names, target2);
console.log(`Index of ${target1}: ${index1}`);
console.log(`Index of ${target2}: ${index2}`);
