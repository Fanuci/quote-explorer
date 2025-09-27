// Fetch a random quote
async function fetchQuote() {
  try {
    // Using HTTP for local testing (HTTPS was causing cert error on your PC)
    const response = await fetch("http://api.quotable.io/random");
    if (!response.ok) throw new Error("Network response was not ok");
    const data = await response.json();

    document.getElementById("quote").innerText = data.content;
    document.getElementById("author").innerText = `— ${data.author}`;
    document.getElementById("error").innerText = "";
  } catch (error) {
    document.getElementById("error").innerText = "Failed to fetch";
  }
}

// Search quotes by keyword
async function searchQuotes(keyword) {
  try {
    const response = await fetch(`http://api.quotable.io/search/quotes?query=${keyword}`);
    if (!response.ok) throw new Error("Search failed");
    const data = await response.json();

    if (data.count > 0) {
      const quote = data.results[0]; // first match
      document.getElementById("quote").innerText = quote.content;
      document.getElementById("author").innerText = `— ${quote.author}`;
      document.getElementById("error").innerText = "";
    } else {
      document.getElementById("quote").innerText = "No quotes found.";
      document.getElementById("author").innerText = "";
    }
  } catch (error) {
    document.getElementById("error").innerText = "Search failed. Try again.";
  }
}

// Copy quote to clipboard
function copyQuote() {
  const quote = document.getElementById("quote").innerText;
  navigator.clipboard.writeText(quote).then(() => {
    alert("Quote copied to clipboard!");
  });
}

// Event Listeners
document.getElementById("new-quote").addEventListener("click", fetchQuote);
document.getElementById("retry").addEventListener("click", fetchQuote);
document.getElementById("copy-quote").addEventListener("click", copyQuote);

document.getElementById("search-btn").addEventListener("click", () => {
  const keyword = document.getElementById("search-input").value.trim();
  if (keyword) searchQuotes(keyword);
});

// Load first quote when page starts
document.addEventListener("DOMContentLoaded", fetchQuote);
