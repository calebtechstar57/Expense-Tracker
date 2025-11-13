const expenseInput = document.querySelector('#expense-name');
const amountInput = document.querySelector('#expense-amount');
const button = document.querySelector('#btn')

const expenseDisplay = document.querySelector('.expense-display');

const totalDisplay = document.querySelector('.total-display');
const currencySelector = document.querySelector("select")
const expenses = JSON.parse(localStorage.getItem("expense")) || [];
renderExpenses()


function renderExpenses() {
  let total = 0;
  let expenseHTML = '';
  let currency = '';
  if (currencySelector.value === "dollar") {
    currency = "$"
  } else {
    currency = "₦"
  }
  for (let i = 0; i < expenses.length; i++) {
    const amount = Number(expenses[i].amount);
    total += amount;

    const html = `
      <div class="expense-item">
        <span>${expenses[i].name} - ${currency}${amount.toLocaleString()} </span>
        
      
        <button class="delete-btn" onclick="
          expenses.splice(${i}, ${1});
          localStorage.setItem('expense', JSON.stringify(expenses));
          renderExpenses();
        ">X
        </button>
      </div>
    `;
    expenseHTML += html;
  }


  console.log(currencySelector.value);
  expenseDisplay.innerHTML = expenseHTML;
  totalDisplay.textContent = `Total: ${currency} ${total.toLocaleString()}`;
}

function addExpense() {
  const name = expenseInput.value;
  const amount = amountInput.value;

  if (name.trim() === '' || amount.trim() === '' || isNaN(amount)) {
    alert("Enter Valid data");
    return;
  }

  const expense = { name, amount };
  expenses.push(expense);
  localStorage.setItem("expense", JSON.stringify(expenses));

  expenseInput.value = '';
  amountInput.value = '';
  renderExpenses();
}

button.addEventListener('click', function () {
  addExpense()
});
