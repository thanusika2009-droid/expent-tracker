
const descriptionInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const categoryInput = document.getElementById("category");
const typeInput = document.getElementById("type");
const addButton = document.getElementById("addButton");
const expenseList = document.getElementById("expenseList");

const balanceDisplay = document.getElementById("balance");
const incomeDisplay = document.getElementById("income");
const expensesDisplay = document.getElementById("expenses");

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

function updateDashboard() {
    let income = 0;
    let expenses = 0;

    transactions.forEach(function(item) {
        if (item.type === "income") {
            income += item.amount;
        } else {
            expenses += item.amount;
        }
    });

    incomeDisplay.textContent = "₹" + income;
    expensesDisplay.textContent = "₹" + expenses;
    balanceDisplay.textContent = "₹" + (income - expenses);
}

function displayTransactions() {
    expenseList.innerHTML = "";

    transactions.forEach(function(item, index) {
        const listItem = document.createElement("li");

        const details = document.createElement("span");

        const sign = item.type === "income" ? "+" : "-";

        details.textContent =
            item.description + " - " + sign + "₹" +
            item.amount + " (" + item.category + ")";

        if (item.type === "income") {
            details.style.color = "#16845b";
        } else {
            details.style.color = "#d9534f";
        }

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", function() {
            transactions.splice(index, 1);
            saveTransactions();
        });

        listItem.appendChild(details);
        listItem.appendChild(deleteButton);

        expenseList.appendChild(listItem);
    });

    updateDashboard();
}

function saveTransactions() {
    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );

    displayTransactions();
}

addButton.addEventListener("click", function() {
    const description = descriptionInput.value.trim();
    const amount = Number(amountInput.value);
    const category = categoryInput.value;
    const type = typeInput.value;

    if (
        description === "" ||
        amount <= 0 ||
        category === "" ||
        type === ""
    ) {
        alert("Please enter all transaction details!");
        return;
    }

    const transaction = {
        description: description,
        amount: amount,
        category: category,
        type: type
    };

    transactions.push(transaction);

    saveTransactions();

    descriptionInput.value = "";
    amountInput.value = "";
    categoryInput.value = "";
    typeInput.value = "";
});

displayTransactions();

