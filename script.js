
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

// ROMANTIC LOGIN SYSTEM

const loginButton = document.getElementById("loginButton");
const passwordInput = document.getElementById("password");
const loginOverlay = document.getElementById("loginOverlay");
const errorMessage = document.getElementById("errorMessage");

// CHANGE THIS TO YOUR SECRET PASSWORD
const secretPassword = "myhandsome";

loginButton.addEventListener("click", unlockSurprise);

passwordInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        unlockSurprise();
    }
});

function unlockSurprise() {

    if (passwordInput.value.trim() === secretPassword) {

        loginOverlay.style.display = "none";

    } else {

        errorMessage.textContent =
            "Oops! That's not the secret password. Try again, handsome! 💗";

        passwordInput.value = "";
    }
}

