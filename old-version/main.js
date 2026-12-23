
document.addEventListener('fullscreenchange', () => {
  document.body.style.display = 'none';
  document.body.offsetHeight;
  document.body.style.display = '';
});

async function updateQuote() {
  const quoteEl = document.getElementById("quote-text");
  const sourceEl = document.getElementById("quote-source");

  try {
    const res = await fetch("quotes.json");
    const quotes = await res.json();
    const random = quotes[Math.floor(Math.random() * quotes.length)];

    quoteEl.textContent = `"${random.quote}"`;
    sourceEl.textContent = `— ${random.book}, ${random.author}`;
  } catch (err) {
    quoteEl.textContent = "Currently reading...";
    sourceEl.textContent = "";
  }
}

updateQuote();