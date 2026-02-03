// get canvas and context
const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

// score element
const scoreText = document.getElementById("score");

// size of one box
const box = 20;

// game variables
let score = 0;
let direction = "RIGHT";

// snake body (array of positions)
let snake = [
  { x: 200, y: 200 }
];

// food (seed)
let food = createFood();

// start game loop
let game = setInterval(drawGame, 120);

// keyboard control
document.addEventListener("keydown", changeDirection);

// ---------------- FUNCTIONS ---------------- //

// change snake direction
function changeDirection(event) {
  if (event.key === "ArrowUp" && direction !== "DOWN") {
    direction = "UP";
  }
  if (event.key === "ArrowDown" && direction !== "UP") {
    direction = "DOWN";
  }
  if (event.key === "ArrowLeft" && direction !== "RIGHT") {
    direction = "LEFT";
  }
  if (event.key === "ArrowRight" && direction !== "LEFT") {
    direction = "RIGHT";
  }
}

// create food at random position
function createFood() {
  return {
    x: Math.floor(Math.random() * 20) * box,
    y: Math.floor(Math.random() * 20) * box
  };
}

// main game function
function drawGame() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // draw snake
  for (let i = 0; i < snake.length; i++) {
    ctx.fillStyle = i === 0 ? "lime" : "green";
    ctx.fillRect(snake[i].x, snake[i].y, box, box);
  }

  // draw food (seed)
  ctx.fillStyle = "red";
  ctx.fillRect(food.x, food.y, box, box);

  // get snake head position
  let headX = snake[0].x;
  let headY = snake[0].y;

  // move head
  if (direction === "UP") headY -= box;
  if (direction === "DOWN") headY += box;
  if (direction === "LEFT") headX -= box;
  if (direction === "RIGHT") headX += box;

  // check if snake eats food
  if (headX === food.x && headY === food.y) {
    score++;
    scoreText.innerText = score;
    food = createFood();
  } else {
    snake.pop(); // remove tail
  }

  let newHead = { x: headX, y: headY };

  // check wall collision
  if (
    headX < 0 ||
    headY < 0 ||
    headX >= canvas.width ||
    headY >= canvas.height ||
    hitSelf(newHead)
  ) {
    clearInterval(game);
    alert("Game Over! Your score: " + score);
    return;
  }

  // add new head
  snake.unshift(newHead);
}

// check self collision
function hitSelf(head) {
  for (let i = 0; i < snake.length; i++) {
    if (head.x === snake[i].x && head.y === snake[i].y) {
      return true;
    }
  }
  return false;
}

// restart game
function restartGame() {
  clearInterval(game);
  score = 0;
  scoreText.innerText = score;
  direction = "RIGHT";
  snake = [{ x: 200, y: 200 }];
  food = createFood();
  game = setInterval(drawGame, 120);
}
