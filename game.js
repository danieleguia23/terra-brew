const canvas = document.getElementById("terraGame");
const ctx = canvas.getContext("2d");
const scoreLabel = document.getElementById("scoreLabel");

// Game Variables
let score = 0;
let isGameOver = false;
let beans = [];

// The Player (Cup)
const cup = {
    x: canvas.width / 2 - 30,
    y: canvas.height - 60,
    width: 60,
    height: 45,
    color: "#064e3b" // Emerald 900
};

// Handle Mouse Movement
canvas.addEventListener("mousemove", (e) => {
    const rect = canvas.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    // Center the cup on the mouse
    cup.x = mouseX - cup.width / 2;

    // Keep cup inside the canvas borders
    if (cup.x < 0) cup.x = 0;
    if (cup.x + cup.width > canvas.width) cup.x = canvas.width - cup.width;
});

function spawnBean() {
    if (Math.random() < 0.03) { // Adjust frequency
        beans.push({
            x: Math.random() * (canvas.width - 20),
            y: -20,
            speed: 3 + Math.random() * 3,
            radius: 8
        });
    }
}

function update() {
    if (isGameOver) return;

    spawnBean();

    for (let i = beans.length - 1; i >= 0; i--) {
        beans[i].y += beans[i].speed;

        // Collision detection (Catching the bean)
        if (
            beans[i].y + beans[i].radius > cup.y &&
            beans[i].x > cup.x &&
            beans[i].x < cup.x + cup.width
        ) {
            score++;
            scoreLabel.innerText = "SCORE: " + (score < 10 ? "0" + score : score);
            beans.splice(i, 1);
        } 
        // Game Over (Bean hits the bottom)
        else if (beans[i].y > canvas.height) {
            isGameOver = true;
            alert("Game Over! Your Terra Score: " + score);
            document.location.reload();
        }
    }
}

function draw() {
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw the Cup
    ctx.fillStyle = cup.color;
    // Draw a trapezoid shape for the cup
    ctx.beginPath();
    ctx.moveTo(cup.x, cup.y);
    ctx.lineTo(cup.x + cup.width, cup.y);
    ctx.lineTo(cup.x + cup.width - 10, cup.y + cup.height);
    ctx.lineTo(cup.x + 10, cup.y + cup.height);
    ctx.closePath();
    ctx.fill();

    // Draw the Beans
    ctx.fillStyle = "#451a03"; // Dark Bean Brown
    beans.forEach(bean => {
        ctx.beginPath();
        ctx.arc(bean.x, bean.y, bean.radius, 0, Math.PI * 2);
        ctx.fill();
        // Add a little highlight to the bean
        ctx.fillStyle = "#78350f";
        ctx.beginPath();
        ctx.arc(bean.x - 2, bean.y - 2, 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#451a03"; 
    });

    update();
    requestAnimationFrame(draw);
}

// Start the game loop
draw();