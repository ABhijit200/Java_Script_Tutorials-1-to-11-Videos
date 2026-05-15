function eatpizza(){
    console.log("It time to eat pizza as i have ordered it")
}

function deliveryofpizza(){
    console.log("Ordered Dispatched")
    console.log("Order is Out for delivery")

}

function watchreelsuntilpizzaarrives(){
    console.log("I have ordered the pizza and waiting for the order to arrrived")
}

function orderpizza(callback1, callback2, callback3){
    console.log("Pizza ordered..!")
    setTimeout(() =>{
        console.log("Waiting for 5 seconds to delivery of pizza, Calling the reels function");
        callback1();

    }, 2000);
    
    setTimeout(() =>{
        console.log("Waiting for 2 seconds to delivery the pizza!, calling delivery of pizza");
        callback2();

    }, 3000);

    setTimeout(() =>{
        console.log("Waiting for the 5 seconds to delivery of pizza, calling eat pizza");
         callback3();

    }, 5000);
    
   
}
orderpizza(eatpizza,deliveryofpizza, watchreelsuntilpizzaarrives);