// Typing intro
var typed = new Typed("#typing", {
strings:[
"Today is not just a birthday...",
"You are officially 18 ❤️",
"I made something special for you..."
],
typeSpeed:50
});

function start(){
document.getElementById("intro").style.display="none";
document.getElementById("main").style.display="block";
createReasons();
}

// 18 reasons generator
function createReasons(){

const container = document.getElementById("reasons");

// WRITE YOUR 18 PERSONAL MESSAGES HERE
const reasons = [
"Your \"TT\"",
"You understand me like no one else",
"You are insanely cute",
"You make life exciting",
"How you love doing kalesh with me !",
"You humour is lovely",
"Your ambitions (how you wanna buy that expensive building one day)",
"You are understanding",
"You care deeply",
"Your cat stickers",
"You are beautiful inside and out",
"You believe in me",
"Our conversations can go on forever",
"You are my comfort place",
"You make me grow",
"You are unique",
"You make life brighter",
"And simply because you are YOU ❤️"
];

for(let i=0;i<18;i++){

let card=document.createElement("div");
card.className="card";
card.innerHTML="Reason "+(i+1);

card.onclick=function(){
showPopup(reasons[i]);
}

container.appendChild(card);
}

}


// Final birthday surprise
function final(){

document.getElementById("main").style.display="none";
document.getElementById("final").style.display="flex";

// confetti animation
confetti({
particleCount:200,
spread:120
});

console.log("If you opened developer console... I love you ❤️");

}

function showPopup(message){
document.getElementById("popupText").innerText = message;
document.getElementById("popup").style.display="flex";
}

function closePopup(){
document.getElementById("popup").style.display="none";
}


// Floating hearts background
function createHearts(){

setInterval(()=>{

let heart=document.createElement("div");
heart.className="heart";
heart.innerHTML="❤";

heart.style.left=Math.random()*100+"vw";
heart.style.fontSize=(Math.random()*20+10)+"px";
heart.style.animationDuration=(Math.random()*5+5)+"s";

document.body.appendChild(heart);

setTimeout(()=>heart.remove(),8000);

},500);
}

createHearts();
