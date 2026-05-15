function f1(){
    {
        var x = 10;
        

    }
    console.log("value of x inside function but outside nested block is ", x);
   

    

}
f1();

console.log("====We are using the var keyboard=======")

function f2(){
    {
        var y = 20;
    }
    console.log("Value of y inside the function but outside the nested block is", y);
}
f2();

console.log("====Var can be redeclare but let cannot be redeclare======")

function f3(){
    {
        let x = 23;
        let x = 23;

    }

    console.log("value of x inside function but utside nested block is ", x);
    
}
f3();

function f4(){

    {

        var y = 23;
        var y = 23;

    }
     console.log("value of x inside function but utside nested block is ", y);
    
    
}
f4();