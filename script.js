
// ======================================
// SCREEN CONTROL
// ======================================

const screens = document.querySelectorAll(".screen");

function showScreen(screenId) {

    screens.forEach(screen => {
        screen.classList.remove("active");
    });

    document.getElementById(screenId).classList.add("active");

}


// ======================================
// FALLING FLOWERS AND ROSE PETALS
// ======================================

const decorationArea = document.getElementById("fallingDecorations");

const decorations = [
    "🌸",
    "🌷",
    "🌼",
    "🌺",
    "🌹",
    "❀",
    "✿",
    "❁"
];

function createFallingDecoration() {

    const decoration = document.createElement("span");

    decoration.classList.add("falling-decoration");

    decoration.textContent =
        decorations[Math.floor(Math.random() * decorations.length)];

    decoration.style.left = Math.random() * 100 + "vw";

    decoration.style.fontSize =
        (15 + Math.random() * 18) + "px";

    const duration = 6 + Math.random() * 5;

    decoration.style.animationDuration = duration + "s";

    decorationArea.appendChild(decoration);

    setTimeout(() => {
        decoration.remove();
    }, duration * 1000);

}

// Flowers and petals keep falling on every slide.
setInterval(createFallingDecoration, 350);


// ======================================
// MUSIC CONTROL
// ======================================

const music1 = document.getElementById("music1");
const music2 = document.getElementById("music2");

const musicControl = document.getElementById("musicControl");

let currentMusic = null;
let musicIsPlaying = false;

function playMusic(song) {

    if (currentMusic && currentMusic !== song) {
        currentMusic.pause();
        currentMusic.currentTime = 0;
    }

    currentMusic = song;

    song.play().then(() => {

        musicIsPlaying = true;
        musicControl.textContent = "🔊";
        musicControl.classList.remove("hidden");

    }).catch(() => {

        musicIsPlaying = false;
        musicControl.textContent = "🔇";
        musicControl.classList.remove("hidden");

    });

}

musicControl.addEventListener("click", () => {

    if (!currentMusic) return;

    if (musicIsPlaying) {

        currentMusic.pause();
        musicIsPlaying = false;
        musicControl.textContent = "🔇";

    } else {

        currentMusic.play().then(() => {
            musicIsPlaying = true;
            musicControl.textContent = "🔊";
        }).catch(() => {
            musicIsPlaying = false;
            musicControl.textContent = "🔇";
        });

    }

});


// ======================================
// PASSWORD SCREEN
// ======================================

const correctPassword = "1997";

let enteredPassword = "";
let wrongAttempts = 0;

const dots = document.querySelectorAll(".dot");

const passwordMessage = document.getElementById("passwordMessage");

const passwordClues = document.getElementById("passwordClues");

const keypadButtons = document.querySelectorAll(".key");

function updatePasswordDots() {

    dots.forEach((dot, index) => {

        if (index < enteredPassword.length) {
            dot.classList.add("filled");
        } else {
            dot.classList.remove("filled");
        }

    });

}

function resetPassword() {

    enteredPassword = "";
    updatePasswordDots();

}

function checkPassword() {

    if (enteredPassword === correctPassword) {

        passwordMessage.textContent = "Yayyy! You unlocked it! 💗";

        // Music 1 starts immediately after the correct password.
        playMusic(music1);

        setTimeout(() => {

            showScreen("letterScreen");

        }, 400);

    } else {

        wrongAttempts++;

        passwordMessage.innerHTML =
            "Oopsie! 🎀<br>" +
            "That's not the magic number, silly! 💗<br>" +
            "Your surprise isn't that easy to unlock! 🎁";

        // Show clues after the first wrong attempt.
        if (wrongAttempts >= 1) {
            passwordClues.classList.remove("hidden");
        }

        resetPassword();

    }

}

keypadButtons.forEach(button => {

    button.addEventListener("click", () => {

        const key = button.dataset.key;

        if (key === "clear") {

            enteredPassword = enteredPassword.slice(0, -1);
            updatePasswordDots();
            return;

        }

        if (key === "reset") {

            resetPassword();
            passwordMessage.textContent = "";
            return;

        }

        if (enteredPassword.length < 4) {

            enteredPassword += key;

            updatePasswordDots();

        }

        if (enteredPassword.length === 4) {

            checkPassword();

        }

    });

});


// ======================================
// LETTER SCREEN
// ======================================

document.getElementById("letterNextButton")
    .addEventListener("click", () => {

        showScreen("cakeScreen");

        prepareCake();

    });


// ======================================
// CAKE SCREEN
// ======================================

const startCakeButton = document.getElementById("startCakeButton");

const cakeInstruction = document.getElementById("cakeInstruction");

const countdown = document.getElementById("countdown");

const cakeWish = document.getElementById("cakeWish");

const candles = document.querySelectorAll(".candle");

let cakeSequenceStarted = false;


function prepareCake() {

    cakeSequenceStarted = false;

    // Light all four candles.
    candles.forEach(candle => {

        candle.classList.remove("blowing");
        candle.classList.remove("blown");

    });

    startCakeButton.classList.remove("hidden");

    countdown.classList.add("hidden");
    cakeWish.classList.add("hidden");

    cakeInstruction.textContent =
        "Your birthday wish is waiting...";

}


function wait(milliseconds) {

    return new Promise(resolve => {
        setTimeout(resolve, milliseconds);
    });

}


async function beginCakeSequence() {

    if (cakeSequenceStarted) return;

    cakeSequenceStarted = true;

    // Remove the tap message after she taps.
    startCakeButton.classList.add("hidden");

    cakeInstruction.textContent = "Blow the candles in...";

    countdown.classList.remove("hidden");

    // Countdown: 3, 2, 1.
    for (let number = 3; number >= 1; number--) {

        countdown.textContent = number;

        countdown.style.animation = "none";
        void countdown.offsetWidth;
        countdown.style.animation = "countdownPop 0.5s ease";

        await wait(1000);

    }

    countdown.classList.add("hidden");

    // Start the animated blowing sequence.
    cakeInstruction.textContent = "Blow the candles! 💨";

    candles.forEach(candle => {
        candle.classList.add("blowing");
    });

    // Let the flames bend, flicker and gradually disappear.
    await wait(2000);

    // Show smoke after the flames go out.
    candles.forEach(candle => {

        candle.classList.remove("blowing");
        candle.classList.add("blown");

    });

    // Music 1 continues here. Music 2 does NOT start yet.
    cakeInstruction.textContent = "Make your wish! 💗";

    await wait(300);

    cakeWish.classList.remove("hidden");

    // Keep the wish message visible for 2 seconds.
    await wait(2000);

    showScreen("heartsScreen");

    startHearts();

}


startCakeButton.addEventListener("click", beginCakeSequence);


// ======================================
// 29 HEARTS
// ======================================

const heart = document.getElementById("heart");

const heartMessage = document.getElementById("heartMessage");

const heartCounter = document.getElementById("heartCounter");

const heartInstruction = document.getElementById("heartInstruction");

const heartArea = document.getElementById("heartArea");

const thankYouMessage = document.getElementById("thankYouMessage");

const lastThingButton = document.getElementById("lastThingButton");


const heartMessages = [

    "Love youuu 💗",
    "My sunshine ☀️",
    "Cutie pie 🎀",
    "Forever special 💕",
    "Big hugs 🫂",
    "My favourite 🌷",
    "Stay magical ✨",
    "My constant 💕",
    "Best sister 💗",
    "Pure happiness 🌸",
    "My safe place 🫶",
    "Endless love 💞",
    "Beautiful soul 🌷",
    "Keep smiling ☀️",
    "My partner 💗",
    "Always precious 🎀",
    "My happiness 💕",
    "One in a million ✨",
    "My favourite human 🫶",
    "So much love 💗",
    "Stay blessed 🌸",
    "Forever together 💞",
    "My biggest cheerleader 🎀",
    "Sweetest soul 💕",
    "Never change 🌷",
    "My forever friend 💗",
    "Lucky to have you 🫶",
    "Always my sister 💞",
    "Love you endlessly 💗"

];


let heartIndex = 0;

let heartIsPopping = false;

let heartTimer = null;


function startHearts() {

    heartIndex = 0;

    heartIsPopping = false;

    heartMessage.classList.add("hidden");
    thankYouMessage.classList.add("hidden");

    heartInstruction.classList.remove("hidden");
    heartCounter.classList.remove("hidden");

    heartArea.classList.remove("hidden");

    heartMessage.textContent = "";

    showNextHeart();

}


function showNextHeart() {

    heartIsPopping = false;

    heartMessage.classList.add("hidden");

    heartCounter.textContent =
        `Heart ${heartIndex + 1} of 29`;

    heart.className = "heart-button";

    // Choose a soft pastel heart colour.
    const pastelNumber = Math.floor(Math.random() * 6) + 1;

    heart.classList.add(`pastel-${pastelNumber}`);

    // Give each heart a different size.
    const heartSize = 0.8 + Math.random() * 0.55;

    heart.style.transform = `scale(${heartSize})`;

    // Slightly different position for every heart.
    const maxLeft = Math.max(0, heartArea.clientWidth - 110);

    const randomLeft = Math.random() * maxLeft;

    heart.style.left = randomLeft + "px";

    heart.style.top = (20 + Math.random() * 65) + "px";

    heart.classList.remove("hidden");

}


heart.addEventListener("click", async () => {

    if (heartIsPopping) return;

    if (heartIndex >= 29) return;

    heartIsPopping = true;

    // Music 2 starts immediately on the FIRST heart pop.
    if (heartIndex === 0) {

        playMusic(music2);

    }

    // Pop animation.
    heart.classList.add("popping");

    // Show the message for the popped heart.
    heartMessage.textContent = heartMessages[heartIndex];

    heartMessage.classList.remove("hidden");

    heartIndex++;

    // Wait for the pop animation.
    await wait(350);

    heart.classList.add("hidden");

    // Wait 1 second before showing the next heart.
    await wait(1000);

    if (heartIndex < 29) {

        showNextHeart();

    } else {

        // All 29 hearts have been popped.
        heartArea.classList.add("hidden");

        heartInstruction.classList.add("hidden");

        heartCounter.classList.add("hidden");

        heartMessage.classList.add("hidden");

        thankYouMessage.classList.remove("hidden");

    }

});


// ======================================
// FINAL SCREEN
// ======================================

lastThingButton.addEventListener("click", () => {

    showScreen("finalScreen");

});
