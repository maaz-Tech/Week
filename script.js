document.addEventListener("DOMContentLoaded", function () {

    const yesBtn = document.getElementById("yesBtn");
    const noBtn = document.getElementById("noBtn");
    const finalMessage = document.getElementById("finalMessage");

    /* 💍 YES Button */
    if (yesBtn) {
        yesBtn.addEventListener("click", function () {
            finalMessage.innerHTML =
                "Yayyyyy 😍💖 Forever Starts Now 💍 <br><br>" +
                "<span style='font-size:20px; font-weight:bold;'>I Love You My Jann ❤️</span>";
            createHearts();
        });
    }

    /* 🙈 NO Button Escape */
    function moveNoButton() {
        if (noBtn) {
            const x = Math.random() * (window.innerWidth - 100);
            const y = Math.random() * (window.innerHeight - 50);
            noBtn.style.position = "absolute";
            noBtn.style.left = x + "px";
            noBtn.style.top = y + "px";
        }
    }

    if (noBtn) {
        noBtn.addEventListener("mouseover", moveNoButton);
        noBtn.addEventListener("touchstart", moveNoButton);
    }

    /* ❤️ Floating Hearts */
    function createHearts() {
        for (let i = 0; i < 25; i++) {
            let heart = document.createElement("div");
            heart.classList.add("heart");
            heart.style.left = Math.random() * 100 + "vw";
            heart.style.animationDuration = (Math.random() * 3 + 3) + "s";
            document.body.appendChild(heart);
            setTimeout(() => heart.remove(), 6000);
        }
    }

});

/* 🎯 QUIZ FUNCTION MUST BE GLOBAL */
function checkAnswer(answer) {
    const result = document.getElementById("quizResult");

    if (answer === "me") {
        result.innerHTML = "Correct! Because I love you more than anything ❤️";
    } else {
        result.innerHTML = "Nope! I love you the most 😎💖";
    }
}
