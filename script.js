const holes = document.querySelectorAll(".hole");
const scoreDisplay = document.getElementById("score");
const timeDisplay = document.getElementById("time");

let score = 0;
let timeLeft = 30;
let currentHole;

function randomHole(){
    holes.forEach(hole=>{
        hole.classList.remove("mole");
    });

    const randomIndex = Math.floor(Math.random()*holes.length);
    currentHole = holes[randomIndex];
    currentHole.classList.add("mole");
}

holes.forEach(hole=>{
    hole.addEventListener("click", ()=>{
        if(hole === currentHole){
            score++;
            scoreDisplay.textContent = score;
            hole.classList.remove("mole");
        }
    });
});

function startGame(){

    score = 0;
    timeLeft = 30;

    scoreDisplay.textContent = score;
    timeDisplay.textContent = timeLeft;

    const moleTimer = setInterval(randomHole,700);

    const countdown = setInterval(()=>{

        timeLeft--;
        timeDisplay.textContent = timeLeft;

        if(timeLeft === 0){
            clearInterval(countdown);
            clearInterval(moleTimer);

            alert("Game Over! Your score: " + score);
        }

    },1000);
}