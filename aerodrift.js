const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const width = 515;
const height = 485;
canvas.width = width;
canvas.height = height;

const carro = new Image();
carro.src = "./imgs/carro.webp";

const player = {
    x: 200,
    y: 200,
    w: 100,
    h: 100,
    angle: 0,
    vx: 0,
    vy: 0,
    speed: 0.25,
    turnSpeed: 0.04,
    friction: 0.985,
    grip: 0.06
};

const keys = { w: false, a: false, s: false, d: false };

window.addEventListener("keydown", (e) => {
    const key = e.key.toLowerCase();
    if (key in keys) keys[key] = true;
});
window.addEventListener("keyup", (e) => {
    const key = e.key.toLowerCase();
    if (key in keys) keys[key] = false;
});

function update() {
    if (keys.a) player.angle -= player.turnSpeed;
    if (keys.d) player.angle += player.turnSpeed;

    if (keys.w) {
        player.vx += Math.cos(player.angle) * player.speed;
        player.vy += Math.sin(player.angle) * player.speed;
    }
    if (keys.s) {
        player.vx -= Math.cos(player.angle) * player.speed;
        player.vy -= Math.sin(player.angle) * player.speed;
    }

    const speedMag = Math.sqrt(player.vx * player.vx + player.vy * player.vy);
    const idealVx = Math.cos(player.angle) * speedMag;
    const idealVy = Math.sin(player.angle) * speedMag;

    player.vx += (idealVx - player.vx) * player.grip;
    player.vy += (idealVy - player.vy) * player.grip;

    player.vx *= player.friction;
    player.vy *= player.friction;

    player.x += player.vx;
    player.y += player.vy;

    if (player.x < 0) player.x = 0;
    if (player.x + player.w > width) player.x = width - player.w;
    if (player.y < 0) player.y = 0;
    if (player.y + player.h > height) player.y = height - player.h;

    ctx.clearRect(0, 0, width, height);

    ctx.save();
    ctx.translate(player.x + player.w / 2, player.y + player.h / 2);
    ctx.rotate(player.angle + Math.PI / 2);
    ctx.drawImage(carro, -player.w / 2, -player.h / 2, player.w, player.h);
    ctx.restore();

    requestAnimationFrame(update);
}

carro.onload = () => {
    update();
};