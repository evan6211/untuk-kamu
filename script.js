document.addEventListener("DOMContentLoaded", () => {

    let score = 0;
    let time = 15;
    let spawn, timer;

    document.getElementById("startBtn").onclick = () => {
        document.getElementById("startScreen").classList.add("hidden");
        document.getElementById("gameScreen").classList.remove("hidden");

        spawn = setInterval(spawnCake, 500);

        timer = setInterval(() => {
            time--;
            document.getElementById("time").innerText = time;

            if (time <= 0) {
                clearInterval(timer);
                clearInterval(spawn);
                endGame();
            }
        }, 1000);
    };

    function spawnCake() {
        const cake = document.createElement("div");
        cake.className = "fallCake";
        cake.innerText = "🍰";

        cake.style.left = Math.random() * (window.innerWidth - 80) + "px";
        cake.style.animationDuration = "3s";

        cake.onclick = () => {
            score++;
            document.getElementById("score").innerText = score;
            cake.remove();
        };

        document.body.appendChild(cake);
        setTimeout(() => cake.remove(), 4000);
    }

    function endGame() {
        document.getElementById("gameScreen").classList.add("hidden");
        document.getElementById("resultScreen").classList.remove("hidden");
        document.getElementById("finalScore").innerText = score;

        document.querySelectorAll(".fallCake").forEach(el => el.remove());
    }

    document.getElementById("nextBtn").onclick = () => {
        document.getElementById("resultScreen").classList.add("hidden");
        document.getElementById("finalScreen").classList.remove("hidden");

        startFinal();
    };

    function startFinal() {
        const cake = document.getElementById("cakeFinal");

        // setelah jatuh → kecil + naik
        setTimeout(() => {
            cake.classList.add("smallUp");
        }, 1000);

        setTimeout(() => {
    const text = document.getElementById("textUcapan");

    // 🔥 paksa tampil + reset semua kemungkinan ketutup
    text.style.display = "block";
    text.style.opacity = "0";

    // 🔥 paksa browser "refresh" element
    text.offsetHeight;

    // 🔥 baru animasi jalan
    text.style.opacity = "1";
    text.style.transform = "translateY(0)";
}, 1800);
    }

});