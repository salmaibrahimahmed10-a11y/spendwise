
let expenses = [];

function addExpenseToPage() {
    const name = document.getElementById("expenseName").value;
    const amount = document.getElementById("expenseAmount").value;
    const category = document.getElementById("expenseCategory").value;

    if (name === "" || amount === "" || category === "") {
        alert("Please fill in all fields!");
        return;
    }

    const expense = {
        name: name,
        amount: Number(amount),
        category: category
    };

    expenses.push(expense);

    const list = document.getElementById("expenseList");
    const item = document.createElement("li");

    item.textContent = name + " - " + amount + " - " + category;

    list.appendChild(item);

    document.getElementById("expenseName").value = "";
    document.getElementById("expenseAmount").value = "";
    document.getElementById("expenseCategory").value = "";
}

