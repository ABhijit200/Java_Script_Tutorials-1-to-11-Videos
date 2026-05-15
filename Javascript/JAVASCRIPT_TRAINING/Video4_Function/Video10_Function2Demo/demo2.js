//Take nothing and return nothing

// function sum1(){
//     let x = 10;
//     let y = 56;
//     console.log("sum is " + (x+y))
// }
// sum1();

// Take nothing and return something 

function sum2(){
    let x = 67;
    let y = 78;
    return x+y;
}
    
    let returnedsum = sum2();
    console.log("Returned sum is :" , returnedsum);

    // Take something and return nothing 

    function sum3(x, y){
        console.log("Sum of two no is:",(x+y))
        
    }
    sum3(34,67);


    function getmyFullName(Fname, Mname, Lname){
        return Fname+Mname+Lname;
    }
    console.log("My full name is: " +getmyFullName("Abhijit",  "Pankaj",  "Thakur"));

