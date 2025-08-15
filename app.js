let gameSeq = [];
let userSeq = [];

let started = false;
let level = 0;
let highScore = 0;

let btns = ["red", "green", "yellow", "purple"];  // using the rand method we generate 0-3 index (to access random btns)

let h2 = document.querySelector("h2");

document.addEventListener("keypress", function(){
    if(started==false){
        console.log("Game Started");
        started=true;

        levelUp();

    }
});

function gameFlash(btn){
    btn.classList.add("flash");              // adding a flash class
    setTimeout(function(){
        btn.classList.remove("flash");      // removing the flash after 0.25s
    }, 250);
}
function userFlash(btn){
    btn.classList.add("userflash");              // adding a flash class
    setTimeout(function(){
        btn.classList.remove("userflash");      // removing the flash after 0.25s
    }, 250);
}



function levelUp(){
    userSeq=[];    //major change
    level++;                                // this will level up 
    h2.innerText=`Level ${level}`;          // change the level number from our heading 2 

    // random button choose                 // choose a random button 
    let randIdx = Math.floor(Math.random()*3);  // will choose a random number from 0-3
    let randColor = btns[randIdx];              // which will store the color - randindex of our btns array(will gen rand color)
    let randBtn = document.querySelector(`.${randColor}`); //selecting that random button (by class)

    gameSeq.push(randColor);
    gameFlash(randBtn);                             // flash a button(argument : that rand button)
}

function checkAns(idx){
     // to check if the ans matches with the current level
     if(userSeq[idx]===gameSeq[idx]){
        if(userSeq.length==gameSeq.length){
            setTimeout(levelUp, 1000)   // incase the btn press(flash is same color) and the game randcolor flash is same
        }
     }else{
        h2.innerHTML=`Game over! <b>Your score is ${level}</b> <br> press any key to start again`;
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(() => {
            document.querySelector("body").style.backgroundColor="white";
        }, 200);
        reset();
     }
}


//3



function btnPress(){      // whichever button we pressed it will make that btn flash
    let btn = this;       //this will be the btn we just clicked 
    userFlash(btn);        // this btn will be an argument for btnFlash() function- which will flash the btn we just clicked

    let userColor = btn.getAttribute("id");
    userSeq.push(userColor);

    checkAns(userSeq.length-1);
};

let allBtns = document.querySelectorAll(".btn");    // accessing all the btns
for(btn of allBtns){                           // loop for applying eventlistener for all btns
    btn.addEventListener("click", btnPress);   // passing in btn.press function as an argument
};



function reset(){
    if(level > highScore){
        highScore = level;
        document.getElementById("high-score").innerText = `High Score: ${highScore}`;
    }

    started=false;
    userSeq=[];
    gameSeq=[];
    level=0;
}