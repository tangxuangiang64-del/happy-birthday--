const openGiftButton = document.getElementById("openGift");
const giftContent = document.getElementById("giftContent");

openGiftButton.addEventListener("click", function () {

    giftContent.classList.remove("hidden");
    giftContent.classList.add("fade");

    openGiftButton.innerText = "Hết oiii ♡";
    openGiftButton.disabled = true;

    document.getElementById("letter").scrollIntoView({
        behavior: "smooth"
    });

    createHearts();
});

function createHearts() {

    const symbols = ["♡", "♥", "💕"];

    for (let i = 0; i < 14; i++) {

        setTimeout(function () {

            const heart = document.createElement("div");

            heart.className = "floating-heart";

            heart.innerText =
                symbols[Math.floor(Math.random() * symbols.length)];

            heart.style.left = Math.random() * 100 + "vw";

            document.body.appendChild(heart);

            setTimeout(function () {
                heart.remove();
            }, 5000);

        }, i * 250);
    }
}