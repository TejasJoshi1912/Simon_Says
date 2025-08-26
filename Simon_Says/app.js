let gameSeq = [];
let userSeq = [];
let btns = ["red","yellow","green","purple"];

let started = false;
let level = 0;
    let h2 = document.querySelector("h2");


document.addEventListener("keypress",function(){
    if(started == false){
        console.log("game started!");
        started = true;
    }
    levelUp();
});

function gameFlash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },200  )
}
function userFlash(btn){
    btn.classList.add("userflash");
    setTimeout(function(){
        btn.classList.remove("userflash");
    },250  )
}

function levelUp(){
    userSeq = [];
    level++;
    h2.innerText=`level ${level}`;
    let randIndex = Math.floor(Math.random()*4);
    let randColor = btns[randIndex];

    let randBtn = document.querySelector(`.${randColor}`);
    // console.log(randIndex);
    // console.log(randColor);
    // console.log(randBtn);
    gameSeq.push(randColor);
    console.log(gameSeq);


    gameFlash(randBtn);


}

function checkAns(idx){
    if(userSeq[idx] === gameSeq[idx]){
        if(userSeq.length === gameSeq.length){
            setTimeout(levelUp, 500);
        }
    } else {
        let score = level;   // store score before reset
        h2.innerHTML = `Game Over! Your score was <b>${score}</b> <br> Press any key to restart.`;
        document.querySelector("body").style.backgroundColor  = "#FF00FF";

        setTimeout(function(){
            document.querySelector("body").style.backgroundColor= "white";
        }, 200);

        resetGame();
    }
}
function btnPress(){
     let btn = this;
    userFlash(btn);
    
    userColor = btn.getAttribute("id");
    userSeq.push(userColor);

    checkAns(userSeq.length-1);


}

let allBtns = document.querySelectorAll(".btn");
for (btn of allBtns){
    btn.addEventListener("click",btnPress);
}
function resetGame(){
    gameSeq = [];
    userSeq = [];
    level = 0;
    started = false;
}

