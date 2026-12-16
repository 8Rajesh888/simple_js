const sayHello = function () {
    console.log("Hello!");
};

const sayGoodBye = function () {
    console.log("GoodBye!");
};

const printAstrick = function (i, times) {
    console.log(" ".repeat(times - i) + repeat(i + 1 + i));
}

const print100 = function () {
    console.log(100);

}

const repeat = function (action, secondAction, times) {
    for (let i = 0; i < times; i++) {
        action(secondAction, i);
    }
};

// repeat(printAstrick, 8);

const double = function (fn) {
    return fn * 2;
}

const square = function (fn) {
    return fn ** 2;
}

const apply = function (fn, value) {
    return fn(value);
};

// console.log(apply(double, 6));
// console.log(apply(square, 6));


const uppercase = function (text) {
    return text.toUpperCase();
};

const lowercase = function (text) {
    return text.toLowerCase();
};

const transforms = { uppercase, lowercase }

const getTransform = function (name) {
    if (name === "uppercase") {
        return uppercase;
    }
    return lowercase;
}

const transformU = getTransform("uppercase");
const transformL = getTransform("lowercase");

// console.log(transformU("hello"));
// console.log(transformL("Hello"));
// console.log(transforms.lowercase("HEllo"));

// const printDouble = function (x) {
//     console.log(apply(double, x));
// }
// repeat(printDouble, 12345);

const printSquare = function (x) {
    console.log(apply(square, x));
}
// repeat(printSquare, 12345);

const greet = function () {
    return "Hello";
};

const a = greet;
const b = greet();

const twice = function (func, x) {
    return apply(func, x) + apply(func, x);
}

const printTwice = function (func, x) {
    console.log(twice(func, x));
}
// repeat(sayHello, 1)
// repeat(sayGoodBye, 1)
// repeat(print100, 1)

// repeat(printAstrick, 2)
repeat(printTwice, square, 10)