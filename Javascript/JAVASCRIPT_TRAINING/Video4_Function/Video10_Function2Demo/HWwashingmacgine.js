function  putclothsonwashingmachine(){
    console.log("I have put all the clothes in washing machine")
}

function putpowderonwashingmachine(){
    console.log(" I have put the powder on washing machine")
}

function putwashingmachinetimer(){
    console.log("I have put the Timer of wasing machine to 15 minutes on heavy wash")
}

function watchTV(){
    console.log("I will watch 15 minutes TV till my clothes get washes")
}

function washingmachineshout(callback1, callback2, callback3, callback4){
    console.log("Washing machine Shout")

    setTimeout(() =>{
        console.log("Waiting for 3 seconds to add all the clothes on washing machine, calling the powder function")
        callback1();

    }, 3000);

    setTimeout(() =>{
        console.log("I have added detergent powder on washing machine , calling the watch TV function")
        callback2();
        
    }, 2000);

    setTimeout(() =>{
        console.log("I have start watching the TV for 15 minutes till the washing machine shout , calling the shout function")
        callback3();
    }, 10000);
    

    
}
washingmachineshout(putclothsonwashingmachine,putpowderonwashingmachine,putwashingmachinetimer,watchTV  )