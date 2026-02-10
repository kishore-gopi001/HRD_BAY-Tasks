let totalAmount = 0; 
let remainingAmount = 0;

function showAmount() {
  const input = document.querySelector(".totalCash");
  const value = input.value.trim();

  if (value === "" || isNaN(value)) {
    alert("Please enter a valid amount!");
    return;
  }

  totalAmount = parseFloat(value);
  remainingAmount = totalAmount;

  
  input.style.display = "none";
  document.querySelector(".submitBtn").style.display = "none";

 
  const display = document.querySelector(".displayAmount");
  display.textContent = "Total Amount: ₹" + totalAmount;

  
  document.querySelector(".addExpenseSection").style.display = "block";
}

function addExpense() {
  const nameInput = document.querySelector(".expenseName");
  const amountInput = document.querySelector(".expenseAmount");

  const expenseName = nameInput.value.trim();
  const expenseAmount = parseFloat(amountInput.value.trim());

  if (expenseName === "" || isNaN(expenseAmount) || expenseAmount <= 0) {
    alert("Please enter valid expense details!");
    return;
  }

 
  remainingAmount -= expenseAmount;

  if (remainingAmount < 0) {
    alert("Not enough balance!");
    remainingAmount += expenseAmount; 
    return;
  }

  
  const expenseList = document.querySelector(".expenseList");
  const expenseItem = document.createElement("p");
  expenseItem.textContent = `${expenseName}: ₹${expenseAmount}`;
  expenseList.appendChild(expenseItem);

  
  const display = document.querySelector(".displayAmount");
  display.textContent = `Remaining Balance: ₹${remainingAmount}`;

  
  nameInput.value = "";
  amountInput.value = "";
}
