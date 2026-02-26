const canvas = document.getElementById("game");
const scoreElement = document.getElementById("score");
const statusElement = document.getElementById("status");
const context = canvas.getContext("2d");

const gridSize = 20;
const cellSize = canvas.width / gridSize;
let snake = [
  { x: 10, y: 10 },
  { x: 9, y: 10 },
  { x: 8, y: 10 },
];
let direction = { x: 1, y: 0 };
let nextDirection = { x: 1, y: 0 };
let food = { x: 5, y: 5 };
let score = 0;
let isGameOver = false;
let isRunning = false;
let gameTimerId = null;

const randomFood = () => {
  let position;
  do {
    position = {
      x: Math.floor(Math.random() * gridSize),
      y: Math.floor(Math.random() * gridSize),
    };
  } while (snake.some((segment) => segment.x === position.x && segment.y === position.y));
  return position;
};

const drawCell = (x, y, color) => {
  context.fillStyle = color;
  context.fillRect(x * cellSize, y * cellSize, cellSize, cellSize);
};

const draw = () => {
  context.clearRect(0, 0, canvas.width, canvas.height);
  drawCell(food.x, food.y, "#e74c3c");
  snake.forEach((segment, index) => {
    drawCell(segment.x, segment.y, index === 0 ? "#2ecc71" : "#27ae60");
  });
};

const update = () => {
  if (isGameOver) {
    return;
  }
  direction = nextDirection;
  const head = snake[0];
  const newHead = { x: head.x + direction.x, y: head.y + direction.y };
  if (
    newHead.x < 0 ||
    newHead.x >= gridSize ||
    newHead.y < 0 ||
    newHead.y >= gridSize ||
    snake.some((segment) => segment.x === newHead.x && segment.y === newHead.y)
  ) {
    isGameOver = true;
    statusElement.innerText = "游戏结束";
    return;
  }
  snake.unshift(newHead);
  if (newHead.x === food.x && newHead.y === food.y) {
    score += 1;
    scoreElement.innerText = score.toString();
    food = randomFood();
  } else {
    snake.pop();
  }
};

const startGame = () => {
  if (isRunning) {
    return;
  }
  isRunning = true;
  statusElement.innerText = "使用 W A S D 控制";
  gameTimerId = setInterval(() => {
    update();
    draw();
  }, 120);
};

const handleKeyDown = (event) => {
  const key = event.key.toLowerCase();
  if (!isRunning && ["w", "a", "s", "d"].includes(key)) {
    startGame();
  }
  if (key === "w" && direction.y !== 1) {
    nextDirection = { x: 0, y: -1 };
  } else if (key === "s" && direction.y !== -1) {
    nextDirection = { x: 0, y: 1 };
  } else if (key === "a" && direction.x !== 1) {
    nextDirection = { x: -1, y: 0 };
  } else if (key === "d" && direction.x !== -1) {
    nextDirection = { x: 1, y: 0 };
  }
};

window.addEventListener("keydown", handleKeyDown);
food = randomFood();
statusElement.innerText = "按 W A S D 开始";
draw();
