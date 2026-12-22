
const canvas = document.getElementById("magicCanvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let stars = [];
let fireworks = [];

function createStars() {
    stars = [];

    for (let i = 0; i < 100; i++) {
        stars.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 3 + 1,
            speed: Math.random() * 1 + 0.3
        });
    }
}

function drawStars() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    stars.forEach(star => {
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fillStyle = "#ffffff";
        ctx.shadowBlur = 15;
        ctx.shadowColor = "#b58aff";
        ctx.fill();

        star.y -= star.speed;

        if (star.y < 0) {
            star.y = canvas.height;
            star.x = Math.random() * canvas.width;
        }
    });

    fireworks.forEach((particle, index) => {
        ctx.beginPath();
        ctx.arc(
            particle.x,
            particle.y,
            particle.size,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = particle.color;
        ctx.fill();

        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.vy += 0.025;
        particle.life--;

        if (particle.life <= 0) {
            fireworks.splice(index, 1);
        }
    });

    requestAnimationFrame(drawStars);
}

function celebrate() {

    const colors = [
        "#ffb6f9",
        "#ffe66d",
        "#8deaff",
        "#c69bff",
        "#ff7b9c"
    ];

    for (let i = 0; i < 150; i++) {

        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 6 + 2;

        fireworks.push({
            x: canvas.width / 2,
            y: canvas.height / 2,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            size: Math.random() * 4 + 2,
            color: colors[
                Math.floor(Math.random() * colors.length)
            ],
            life: 100
        });
    }

    alert("🎉 HAPPY BIRTHDAY MEGUMI IN JUJUSTU KAISEN HERO! 💙✨");
}

window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    createStars();
});

createStars();
drawStars();
