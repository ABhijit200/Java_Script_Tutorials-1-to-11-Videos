function myfunction() {
    const x = 10;

    console.log("x value in scope is:", x)

    x = 20;
    console.log("x value in scope is:", x)
}

myfunction();
console.log("x value in outside the scope is:", x)