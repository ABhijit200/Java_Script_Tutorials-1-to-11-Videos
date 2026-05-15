console.log("Program started")

function greet(name){
    console.log("Hello..."+ name + "!");
}

function UserInput(callback){
    let userinputname = "Abhijit";
    callback(userinputname);

}
UserInput(greet);
console.log("program ended")