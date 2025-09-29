const form = document.getElementById("transactionForm");
const transactionsList = document.getElementById("transactionsList");
const balanceEl = document.getElementById("balance");

let transactions = [];

function getIcon(description) {
  description = description.toLowerCase();
  if (description.includes("coffee")) return "☕";
  if (description.includes("salary")) return "💰";
  if (description.includes("shopping")) return "🛍️";
  if (description.includes("food")) return "🍔";
  if (description.includes("rent")) return "🏠";
  return "💳"; // default icon
}

function renderTransactions() {
  transactionsList.innerHTML = "";
  let balance = 0;

  transactions.forEach(({ text, amount }) => {
    const isCredit = amount > 0;
    const div = document.createElement("div");
    div.classList.add("transaction");

    const icon = getIcon(text);

    div.innerHTML = `
      <div class="left">
        <span>${icon}</span>
        <div>
          <p>${text}</p>
          <p>${amount > 0 ? "+" : "-"} ₹${Math.abs(amount)}</p>
        </div>
      </div>
      <div class="status ${isCredit ? "credit" : "debit"}">
        ${isCredit ? "C" : "D"}
      </div>
    `;

    transactionsList.appendChild(div);
    balance += amount;
  });

  balanceEl.textContent = `₹${balance}`;
}

document.getElementById("earnBtn").addEventListener("click", (e) => {
  e.preventDefault();
  addTransaction(true);
});

document.getElementById("expBtn").addEventListener("click", (e) => {
  e.preventDefault();
  addTransaction(false);
});

function addTransaction(isCredit) {
  const text = document.getElementById("text").value;
  const amount = parseFloat(document.getElementById("amount").value);

  if (!text || isNaN(amount)) return alert("Please enter valid data");

  const transaction = {
    text,
    amount: isCredit ? amount : -amount,
  };

  transactions.push(transaction);
  renderTransactions();

  form.reset();
}
