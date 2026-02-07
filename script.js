let maxScore = localStorage.getItem("maxScore") || 0;
maxScore = Number(maxScore);

let started = false;
let level = 0;


let gameseq = [];
let userseq = [];
let btns = ["red","yellow","blue","green"];

let h2 = document.querySelector("h2");

document.addEventListener("keypress", function(){
    if(started == false){
        console.log("game started");
        started = true;
        levelup();
    }
})

function levelup(){
    userseq = [];
    level++;
    h2.innerText = `Level ${level}`;
    let randnum = Math.floor(Math.random()*4);
    let randColor = btns[randnum];
    let randbtn = document.querySelector(`.${randColor}`);
    gameseq.push(randColor);
    // console.log("gameseq: ",gameseq);
    btnflash(randbtn);
}

function btnflash(btn){
    btn.classList.add("flash")
    setTimeout(function() {
        btn.classList.remove("flash");
    }, 1000);
}

function userflash(btn) {
    btn.classList.add("userflash");
    setTimeout(function() {
        btn.classList.remove("userflash");
    }, 1000);
}

function check(idx) {
    if(gameseq[idx] === userseq[idx]){
        if(gameseq.length == userseq.length){
            setTimeout(levelup, 1000);
        }
    }
    else{
        maxScore = Math.max(level-1, maxScore);
        localStorage.setItem("maxScore", maxScore);
        h2.innerHTML = `Game Over! Your highest score is ${maxScore} <br> Please press any key to start game`;
        document.body.style.backgroundColor="red";
        setTimeout(() => {
            document.body.style.backgroundColor="white";
        }, 500);
        reset();
    }
}

function btnPress(){
    let btn = this;
    userflash(btn);
    let usercolor = btn.getAttribute("id");
    userseq.push(usercolor);
    // console.log("userseq: ",userseq);
    check(userseq.length-1);
}

let allBtns = document.querySelectorAll(".btn");
for(btn of allBtns){
    btn.addEventListener("click", btnPress);
}

function reset() {
    started = false;
    userseq = [];
    gameseq = [];
    level = 0;
}
