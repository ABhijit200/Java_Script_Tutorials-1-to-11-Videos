let num = 9999999999991;

if(num < 100 && num >10){
    console.log("It is a two digit number")
}
else if(num < 1000 && num >= 100){
    console.log("It is a three digit number")
}
else if (num < 10000 && num >= 1000){
    console.log("It is a four digit number")
}
else if (num < 100000 && num >= 10000){
    console.log("It is a five digit number")
}
else{
    console.log("Number is not between 1 & 99999")
}