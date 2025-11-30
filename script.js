const jokeText = document.getElementById("joke");
const btn = document.getElementById("btn");

async function getJoke() {
    jokeText.innerHTML = "Loading...";

    try {
        const res = await fetch("https://official-joke-api.appspot.com/random_joke");
        const data = await res.json();

        jokeText.innerHTML = `${data.setup} <br><br> 😜 ${data.punchline}`;
    } catch (error) {
        jokeText.innerHTML = "Failed to load joke 😢";
    }
}

btn.addEventListener("click", getJoke);
