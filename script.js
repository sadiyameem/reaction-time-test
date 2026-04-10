const box = document.getElementById("box");
const info = document.getElementById("info");
const result = document.getElementById("result");
const scoreElements = document.querySelectorAll(".score");

const scoreHistory = [];

let startTime = 0;
let correctKey = 0;
let active = false;

function startTest() {
    box.style.display = "none";
    info.textContent = "Wait...";
    result.textContent = "";
    active = false;

    const delay = Math.random() * 3000 + 1000;

    setTimeout(() => {
        const colors = ["red", "blue", "green", "yellow", "pink", "maroon", "violet", "tan", "cyan", "indigo" ];

        const randomColor = colors[Math.floor(Math.random() * colors.length)];

        box.style.background = randomColor;
        const keyMap = {
            red: "r",
            blue: "b",
            green: "g",
            yellow: "y",
            pink: "p",
            maroon: "m",
            violet: "v",
            tan: "t",
            cyan: "c",
            indigo: "i"
        };
        correctKey = keyMap[randomColor];

        box.style.display = "block";
        startTime = Date.now();
        active = true;
        info.textContent = "Press the key!";
    },delay);
}

document.addEventListener("keydown", (e) => {
    if (!active) return;
    const reactionTime = Date.now() - startTime;

    if (e.key.toLowerCase() === correctKey) {
        result.textContent = `Correct! Your time is: ${reactionTime} ms`;
    } else {
        result.textContent = "Wrong key!";
    }

    active = false;
    setTimeout(startTest, 2000);
});

startTest();