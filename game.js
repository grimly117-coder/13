
document.addEventListener("DOMContentLoaded", function() {
    console.log("Doodle Jump Game Loaded");

    const doodler = document.getElementById("doodler");
    const game = document.getElementById("game");

    let doodlerLeft = 100;
    let doodlerBottom = 100;
    let gravity = 0.9;
    let isJumping = false;
    let jumpHeight = 20;
    let fallSpeed = 2;

    function startGame() {
        doodler.style.left = doodlerLeft + "px";
        doodler.style.bottom = doodlerBottom + "px";

        document.addEventListener("keydown", function(e) {
            if (e.key === "ArrowLeft") {
                doodlerLeft -= 20;
                doodler.style.left = doodlerLeft + "px";
            } else if (e.key === "ArrowRight") {
                doodlerLeft += 20;
                doodler.style.left = doodlerLeft + "px";
            }
        });

        setInterval(() => {
            doodlerBottom -= fallSpeed;
            if (doodlerBottom < 0) doodlerBottom = 0;
            doodler.style.bottom = doodlerBottom + "px";
        }, 30);
    }

    startGame();
});
