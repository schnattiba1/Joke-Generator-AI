function getJoke(response) {
  let jokeElement = document.querySelector("#joke");
  jokeElement.classList.add("typewriter");

  // Typewriter effect
  new Typewriter(".typewriter", {
    strings: response.data.answer,
    autoStart: true,
    cursor: "",
    delay: 20,
  });
}

function displayJoke() {
  let jokeElement = document.querySelector("#joke");
  let apiKey = "7b83at211fa42375b047407234bfo5f1";
  let context = "Tell me a random funny joke about Germany in one sentence.";
  let prompt = "Can you please tell me a joke?";
  let apiUrl = `https://api.shecodes.io/ai/v1/generate?prompt=${prompt}&context=${context}&key=${apiKey}`;
  jokeElement.innerHTML = "Generating a joke for you.. please wait...";
  axios.get(apiUrl).then(getJoke);
}

let btn = document.querySelector("#btn");
btn.addEventListener("click", displayJoke);
