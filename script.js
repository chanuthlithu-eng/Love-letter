const envelope = document.getElementById("envelope");

const music = document.getElementById("bgMusic");

envelope.addEventListener("click", () => {
    music.play();
});

function showMessage(){

document.getElementById("surprise").innerHTML = `
<h2>❤️ Surprise ❤️</h2>

<p>
You are the best thing that has ever happened to me.
</p>

<button onclick="loveQuestion()">
Continue
</button>
`;

}

function loveQuestion(){

document.getElementById("surprise").innerHTML = `
<h2>Will you always be mine?</h2>

<button onclick="yesAnswer()">YES ❤️</button>

<button onclick="noAnswer()">NO 😢</button>
`;

}

function yesAnswer(){

document.getElementById("surprise").innerHTML = `
<h1>YAYYYYY ❤️❤️❤️</h1>

<p>
I love you forever.
</p>
`;

}

function noAnswer(){

document.getElementById("surprise").innerHTML = `
<h1>Nice Try 😏</h1>

<p>
The No button never wins.
</p>
`;
}
