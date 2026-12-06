
const openButton = document.getElementById("openButton");
const giftSection = document.getElementById("giftSection");
const surprise = document.getElementById("surprise");

openButton.addEventListener("click", function () {

    giftSection.style.display = "none";

    surprise.classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    createHearts();

});

function createHearts() {

    const symbols = ["❤️", "💕", "💗", "💖", "♡"];

    for (let i = 0; i < 30; i++) {

        setTimeout(() => {

            const heart = document.createElement("div");

            heart.classList.add("heart");

            heart.innerHTML =
                symbols[Math.floor(Math.random() * symbols.length)];

            heart.style.left = Math.random() * 100 + "vw";

            heart.style.animationDuration =
                (4 + Math.random() * 4) + "s";

            document.body.appendChild(heart);

            setTimeout(() => {
                heart.remove();
            }, 8000);

        }, i * 150);

    }

}

function celebrate() {
    createHearts();
}

