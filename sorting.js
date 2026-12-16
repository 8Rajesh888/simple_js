// const numbers = [5, 2, 1, NaN];

// const onePass = (arr, limit) => {
//     const cpArr = [...arr];

//     for (let index = 0; index < arr.length - limit; index++) {
//         if (cpArr[index] > cpArr[index + 1]) {
//             const temp = cpArr[index];
//             cpArr[index] = cpArr[index + 1];
//             cpArr[index + 1] = temp;
//         }
//     }

//     return cpArr
// }

// const bubbleSort = arr => {
//     let currentArr = arr;
//     for (let index = 0; index < arr.length; index++) {
//         currentArr = onePass(currentArr, index + 1)
//     }

//     return currentArr
// }
// console.log(bubbleSort(numbers));

// const original = [5, 2, 4, 1, 3];

// console.log(bubbleSort(original));
// console.log(original);
// console.log(bubbleSort([]), bubbleSort([7]));
// console.log("a" < "b");
// console.log("Z" < "a");
// console.log("apple" < "apricot");
// console.log("10" < "9");
// console.log(10 < 9);

const onePass
    = (arr, limit, comparator) => {
        const cpArr = [...arr];

        for (let index = 0; index < arr.length - limit; index++) {
            if (comparator(cpArr[index], cpArr[index + 1]) > 0) {
                const temp = cpArr[index];
                cpArr[index] = cpArr[index + 1];
                cpArr[index + 1] = temp;
            }
        }

        return cpArr
    }

const bubbleSort
    = (items, comparator) => {
        let currentItems = items;
        for (let index = 0; index < items.length; index++) {
            currentItems = onePass
                (currentItems, index + 1, comparator)
        }

        return currentItems
    }

const isNumberOutOfOrder = (left, right) => left > right;

// console.log(bubbleSortWith([5, 2, 4, 1, 3], isNumberOutOfOrder));
// console.log(
//     bubbleSortWith(["pear", "apple", "fig"], (left, right) => left.length > right.length),
// // );
// console.log(
//     bubbleSortWith(
//         ["pear", "apple", "fig", "banana"],
//         (left, right) => left.length > right.length,
//     ),
// );
// console.log(bubbleSortWith([5, 2, 4, 1, 3], (left, right) => left > right));

const byNumber = (left, right) => left - right;
const byLength = (left, right) => left.length - right.length;

const byText = (left, right) => {
    if (left < right) {
        return -1;
    }

    if (left > right) {
        return 1;
    }

    return 0;
};

const people = [
    { name: "Asha", age: 31 },
    { name: "Ravi", age: 24 },
    { name: "Meera", age: 28 },
];

console.log(bubbleSort([5, 2, 4, 1, 3], byNumber));
console.log(bubbleSort([5, 2, 4, 1, 3], (left, right) => right - left));
console.log(bubbleSort(["pear", "apple", "fig", "banana"], byText));
console.log(bubbleSort(["pear", "apple", "fig", "banana"], byLength));
console.log(bubbleSort(people, (left, right) => left.age - right.age));

const products = [
    { name: "pen", price: 20 },
    { name: "Bag", price: 450 },
    { name: "notebook", price: 60 },
];
products.sort((a, b) => a.price > b.price)