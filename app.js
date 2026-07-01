const squares = document.querySelectorAll(".square");

const scoreDisplay = document.getElementById("score");

const timeLeft = document.getElementById("time-left");

let score = 0;

let currentMole = null;

let result = 0;

let hitPosition;

let currentTime = 60;

let timerId;

let countDownTimerId;


// 두더지 위치 변경

function randomSquare(){

    squares.forEach(square=>{

        square.classList.remove("mole");

    });

    let randomSquare = squares[Math.floor(Math.random()*9)];

    randomSquare.classList.add("mole");

    hitPosition = randomSquare.id;

}


// 점수 계산

squares.forEach(square=>{

    square.addEventListener("mousedown",()=>{

        if(square.id == hitPosition){

            result++;

            scoreDisplay.textContent = result;

            hitPosition = null;

        }

    });

});


// 두더지 이동

function moveMole(){

    timerId = setInterval(randomSquare,700);

}


// 시간 감소

function countDown(){

    currentTime--;

    timeLeft.textContent = currentTime;

    if(currentTime <= 0){

        clearInterval(timerId);

        clearInterval(countDownTimerId);

        alert(`게임 종료!

최종 점수 : ${result}점`);

    }

}


moveMole();

countDownTimerId = setInterval(countDown,1000);