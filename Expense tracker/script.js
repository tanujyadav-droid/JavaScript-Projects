document.addEventListener("DOMContentLoaded", () => {
  const Expense_form = document.getElementById("Expense_form");
  const Expense_name = document.getElementById("Expense_name");
  const Expense_amount = document.getElementById("Expense_amount");
  const Total_amount_display = document.getElementById("Total_amount");
  const Total_no_of_expense_display = document.getElementById(
    "Total_no_of_expense",
  );
  const expenseList = document.getElementById("expenseListDive");

  let expenseArray = JSON.parse(localStorage.getItem("Expenses")) || [];

  renderExpenses();

  Expense_form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (
      Expense_name.value === "" ||
      Expense_amount.value === "" ||
      isNaN(Expense_amount.value) ||
      Expense_amount.value < 0
    ) {
      return;
    }
    const ExpenseObject = {
      id: Date.now(),
      name: Expense_name.value.trim(),
      amount: parseFloat(Expense_amount.value.trim()),
    };
    expenseArray.push(ExpenseObject);
    saveToLocalstorage();
    renderExpenses();
    Expense_name.value = "";
    Expense_amount.value = "";
  });

  expenseList.addEventListener("click", (event) => {
    if (event.target.tagName === "BUTTON") {
      expenseArray = expenseArray.filter(
        (item) => item.id != event.target.dataset.id,
      );
      saveToLocalstorage();
      renderExpenses();
    }
  });

  function saveToLocalstorage() {
    localStorage.setItem("Expenses", JSON.stringify(expenseArray));
  }

  function renderExpenses() {
    expenseList.innerHTML = "";
    let Total = 0;
    expenseArray.forEach((element) => {
      Total += element.amount;
      const ExpenseListItem = document.createElement("div");
      ExpenseListItem.innerHTML = `<p>${element.name}</p>
                <div>
                    <button data-id = "${element.id}">Delete</button>
                    <span>$${element.amount}</span>
                </div>`;
      ExpenseListItem.classList.add("expenseCard");
      expenseList.appendChild(ExpenseListItem);
    });
    Total_amount_display.innerText = `$${Total.toFixed(2)}`;
    Total_no_of_expense_display.innerText = `${expenseArray.length}`;
  }
});
