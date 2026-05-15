console.log("Program started")

function Userorder(foodItem){
    console.log("Thank you For ordering.."  + foodItem + " ! ");
}

function processUserorder(callback){
    let foodItem = "Chicken Fried rice";

    console.log("Order received")
    console.log("You order have been preparing")
    console.log("Order is dispacted")
    console.log("Delivery boy is on the way")
    console.log("Delivery boy is on the location ")

    callback(foodItem);
}

processUserorder(Userorder);

console.log("Program ended")