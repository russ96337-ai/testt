// ==============================
// ELEMENTS
// ==============================

const intro = document.getElementById("intro");
const letterPage = document.getElementById("letterPage");

const yesBtn = document.getElementById("yes");
const noBtn = document.getElementById("no");

const typing = document.getElementById("typing");

const music = document.getElementById("bgMusic");

const hearts = document.getElementById("hearts");

// ==============================
// LETTER
// ==============================

const letter = `Hi, baby. 💗

Before anything else, thank you for this past month. It may not seem like a long time, but to me it has already become one of the happiest parts of my days.

I don't know if I always say the right words, but I hope you know how much I appreciate you. Thank you for staying, for your patience, for your laughter, and for all the little moments we share. Even ordinary conversations feel special because they're with you.

I also want you to remember something, mahal. You never have to earn my kindness or prove that you're enough. I hope that whenever life gets heavy, you can look back at this message and remember that there's someone who genuinely sees you, appreciates you, and cares about your heart.

Aein, I don't expect us to be perfect. I just hope we keep choosing honesty, understanding, and kindness with each other. That's enough for me.

Thank you for letting me be part of your days. Here we are, almost celebrating our first month together, and I can't wait for all the memories we'll create one step at a time.

I hope this little surprise made you smile.

I love appreciating you, baby.`;


// ==============================
// YES BUTTON
// ==============================

yesBtn.addEventListener("click", () => {

    // Hide intro
    intro.classList.add("hidden");

    // Show letter
    letterPage.classList.remove("hidden");

    // Play music
    music.volume = 0.35;

    music.play().catch(err => {
        console.log("Music blocked:", err);
    });

    // Start typing
    typeLetter();

});


// ==============================
// TYPEWRITER
// ==============================

function typeLetter(){

    typing.innerHTML = "";

    let index = 0;

    function write(){

        if(index < letter.length){

            if(letter[index] === "\n"){

                typing.innerHTML += "<br>";

            }else{

                typing.innerHTML += letter[index];

            }

            index++;

            setTimeout(write, 25);

        }

    }

    write();

}


// ==============================
// RUNAWAY BUTTON
// ==============================

noBtn.addEventListener("mouseenter", () => {

    const maxX = window.innerWidth - noBtn.offsetWidth - 30;
    const maxY = window.innerHeight - noBtn.offsetHeight - 30;

    const x = Math.random() * maxX;
    const y = Math.random() * maxY;

    noBtn.style.position = "fixed";
    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";

});


// ==============================
// FLOATING HEARTS
// ==============================

function createHeart(){

    const heart = document.createElement("div");

    heart.className = "heart";

    const emojis = [
        "❤",
        "💗",
        "💕",
        "💖",
        "💝"
    ];

    heart.innerHTML = emojis[Math.floor(Math.random() * emojis.length)];

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize = (18 + Math.random() * 30) + "px";

    heart.style.animationDuration = (5 + Math.random() * 5) + "s";

    hearts.appendChild(heart);

    setTimeout(() => {

        heart.remove();

    },10000);

}

setInterval(createHeart,300);


// ==============================
// CREATE HEARTS IMMEDIATELY
// ==============================

for(let i = 0; i < 25; i++){

    setTimeout(createHeart, i * 150);

}