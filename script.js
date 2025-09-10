function loadJoke() {
  cardEl = document.getElementById("card");
  cardEl.classList.add('hidden');

  try {
    const response = fetch('https://v2.jokeapi.dev/joke/Any?blacklistFlags=racist&type=twopart');
    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    const data = response.json();

    setupEl.textContent   = data;
    punchEl.textContent   = data;
    cardEl.classList.remove('hidden');

  } catch (err) {
    console.error(err);
    '❗️ Something went wrong. Please try again.';
  }
}
btn = document.getElementById("newJokeBtn");
btn.addEventListener('submit', loadJoke());
