const blockHeight = 50;
const blockWidth = 50;

const board = document.querySelector('.board');
const startButton = document.querySelector(".btn-start");
const modal = document.querySelector(".modal");
const startGameModal = document.querySelector(".start-game");
const gameOverModal = document.querySelector(".game-over");
const restartButton = document.querySelector(".btn-restart");
const highScoreElement = document.querySelector("#high-score");
const scoreElement = document.querySelector("#score");
const timeElement = document.querySelector("#time");

const cols = Math.floor(board.clientWidth / blockWidth);
const rows = Math.floor(board.clientHeight / blockHeight);

let highScore = localStorage.getItem("highScore") || (1)
// let highScore = 0
let score = 0
let time = `00:00`
let intervalId = null;
let timeIntervalId = null; 
highScoreElement.innerText = highScore

let food = {
    x:Math.floor(Math.random()*rows) , y:Math.floor(Math.random()*cols)
}
const blocks = []
let snake = [{x:1,y:3},{x:1,y:4},{x:1,y:5}]
let direction = 'down'

for (let row = 0; row<rows;row++) {
        for (let col=0;col<cols;col++){
        const block = document.createElement('div');
        block.classList.add("block");
        board.appendChild(block);
        blocks[ `${row}-${col}` ] = block
    }
}

let isPaused = false;

function render() {
    let head = null

    blocks[`${food.x}-${food.y}`].classList.add("food")

    if(direction === "left"){
        head = {x:snake[0].x , y: snake[0].y-1}
    } else if (direction === "right") {
        head = { x: snake[0].x , y: snake[0].y+1}
    }else if ( direction === "down") {
        head = {x: snake[0].x+1 , y: snake[0].y}
    }else if ( direction === "up") {
        head = {x: snake[0].x-1 , y: snake[0].y}
    }

    if (head.x < 0 || head.x >= rows || head.y < 0 || head.y >=cols ){
        clearInterval(intervalId)
        modal.style.display = "flex"
        startGameModal.style.display = "none"
        gameOverModal.style.display = "flex"
        return;
    }
    
    if(head.x==food.x && head.y == food.y){
        blocks[`${food.x}-${food.y}`].classList.remove("food")
        food = {x:Math.floor(Math.random()*rows) , y:Math.floor(Math.random()*cols)}
        blocks[`${food.x}-${food.y}`].classList.add("food")
        snake.unshift(head)
        score += 10
        scoreElement.innerText = score;
        if(score> highScore){
            highScore = score
            localStorage.setItem("highScore" , highScore.toString())


        }
    }
    for (let i = 1; i < snake.length; i++) {
    if (head.x === snake[i].x && head.y === snake[i].y) {
        clearInterval(intervalId);
        clearInterval(timeIntervalId);

        modal.style.display = "flex";
        startGameModal.style.display = "none";
        gameOverModal.style.display = "flex";
        return;
    }
}


    snake.forEach(segment => {
        blocks[`${segment.x}-${segment.y}`].classList.remove('fill')
    })
    snake.unshift(head)
    snake.pop()

    snake.forEach(segment=>{
        blocks[`${segment.x}-${segment.y}`].classList.add('fill')
    })

    
}

// intervalId = setInterval(() => {
//     render()
// },400);


startButton.addEventListener("click",()=>{
    modal.style.display= "none"
    intervalId = setInterval(()=> {render()},300)
    timeIntervalId = setInterval(() => {
        let [ min , sec ] = time.split(":").map(Number)

        if(sec==59){
            min+=1
            sec=0
        }else {
            sec+=1
        }
        time = `${min}:${sec}`
        timeElement.innerText = time;
    },1000)
})

restartButton.addEventListener("click",restartGame)

function restartGame (){
    blocks[`${food.x}-${food.y}`].classList.remove("food")
    snake.forEach(segment => {
        blocks[`${segment.x}-${segment.y}`].classList.remove('fill')
    })
    direction="down"
    modal.style.display="none"
    snake = [{x:1,y:3},{x:1,y:4},{x:1,y:5}]
    food = {x:Math.floor(Math.random()*rows) , y:Math.floor(Math.random()*cols)}
    intervalId = setInterval(()=> {render()},300)
    score = 0
    scoreElement.innerText = score;
    time = "00:00"
    timeElement.innerText = time;
    highScoreElement.innerText = highScore;

}

addEventListener("keydown", (event) => {
    if (event.key === "ArrowUp" && direction !== "down") direction = "up";
    else if (event.key === "ArrowDown" && direction !== "up") direction = "down";
    else if (event.key === "ArrowLeft" && direction !== "right") direction = "left";
    else if (event.key === "ArrowRight" && direction !== "left") direction = "right";
});

const upBtn = document.querySelector(".ctrl.up");
const downBtn = document.querySelector(".ctrl.down");
const leftBtn = document.querySelector(".ctrl.left");
const rightBtn = document.querySelector(".ctrl.right");

upBtn.addEventListener("click", () => {
    if (direction !== "down") direction = "up";
});

downBtn.addEventListener("click", () => {
    if (direction !== "up") direction = "down";
});

leftBtn.addEventListener("click", () => {
    if (direction !== "right") direction = "left";
});

rightBtn.addEventListener("click", () => {
    if (direction !== "left") direction = "right";
});
