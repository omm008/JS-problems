let btn = document.querySelector("button");

var companyName = "WebAutomy";
var totalItems = 0;

function addToCart(quantity) {
  let items = 0;
  items += quantity;

  console.log(items);
}

addToCart(2);
addToCart(5);
addToCart(3);

function calculateSalary() {
  var baseSalary = 30000;
  if (baseSalary > 20000) {
    let bonus = 5000;
    var totalSalary = baseSalary + bonus;
  }

  console.log(companyName, " ", totalSalary);
}

function placeOrder() {
  console.log("Order placed");
  verifyPayment();
  console.log("Order completed");
}

function verifyPayment() {
  console.log("Verifying Payment");
  generateInvoice();
  console.log("Payment verified");
}

function generateInvoice() {
  console.log("Invoice generated");
  console.trace("Current call stack");
}
placeOrder();
btn.addEventListener("click", placeOrder);

calculateDiscount(1000, 20);

function calculateDiscount(price, discountPercentage) {
  let finalDiscount = (price * discountPercentage) / 100;
  console.log(price - finalDiscount);
}

var calculateDiscount = function calculateDiscount(price, discountPercentage) {
  let finalDiscount = (price * discountPercentage) / 100;
  console.log(price - finalDiscount);
};

const calculateDiscount = function calculateDiscount(
  price,
  discountPercentage,
) {
  let finalDiscount = (price * discountPercentage) / 100;
  console.log(price - finalDiscount);
};

var companyName = "WebAutomy";

function department() {
  let departmentName = "Development";

  console.log(employeeName);

  employee();
}
function employee() {
  let employeeName = "Omm";

  console.log(companyName, departmentName, employeeName);
}

department();

function createCart() {
  let totalItems = 0;

  function addItem(quantity) {
    totalItems += quantity;
    console.log(totalItems);
  }

  return addItem;
}

let cart1 = createCart();
let cart2 = createCart();
let cart3 = cart1;

cart1(2);
cart1(5);

cart2(3);

cart1(1);

cart2(4);

cart3(10);
cart1(2);
cart2(1);

console.log(totalItems);

function createBankAccount(initialBalance) {
  let balance = initialBalance;

  return {
    deposit: function (amount) {
      if (amount <= 0) {
        console.log("Invalid amount");
      } else {
        console.log("Deposited ", amount);
        balance += amount;
      }
    },
    withdraw: function (amount) {
      if (amount > balance) {
        console.log("Insufficient balance");
      } else if (amount <= 0) {
        console.log("Invalid amount");
      } else {
        console.log("Withdrew ", amount);
        balance -= amount;
      }
    },
    getBalance: function (accountName) {
      console.log(accountName + ": ", balance);
    },
  };
}

let account1 = createBankAccount(1000);
let account2 = createBankAccount(5000);

account1.deposit(500);
account1.withdraw(200);
account1.getBalance("Account 1");

account1.withdraw(5000);
account1.deposit(-100);
account1.getBalance("Account 1");

account2.withdraw(1000);
account2.getBalance("Account 2");

account1.balance = 99999;
account1.getBalance("Account 1");

function createClickLimiter(limit) {
  let clickCount = 0;

  function increment() {
    if (limit > 0) {
      clickCount++;
      limit--;
      console.log("Remaining clicks ", limit);
    } else {
      console.log("Limit reached");
    }
  }

  return increment;
}

btn.addEventListener("click", createClickLimiter(5));

function greet(name) {
  console.log("Hello", name);
}

function processUser(callback) {
  let username = "Omm";

  callback(username);
}

processUser(greet);

function printSalary(salary) {
  console.log("Your salary ", salary);
}
function finalSalary(baseSalary, bonus, deduction) {
  return baseSalary + bonus - deduction;
}

function calculateSalary(baseSalary, bonus, deduction, cb1, cb2) {
  console.log("Processing salary...");
  setTimeout(() => {
    let ans = cb1(baseSalary, bonus, deduction);
    cb2(ans);
  }, 2000);
}

console.log("Start");

calculateSalary(30000, 5000, 2000, finalSalary, printSalary);

console.log("End");
