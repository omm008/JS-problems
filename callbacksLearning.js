// //question 1
// function getEmployee(id, callback) {
//   setTimeout(() => {
//     let employee = {
//       id: id,
//       name: "Omm",
//       salary: 30000,
//     };

//     callback(employee);
//   }, 2000);
// }

// function printObj(obj) {
//   console.log(obj);
// }

// let employee = getEmployee(101, printObj);

// console.log(employee);

// // question 2

// function processOrder(price, quantity, callback) {
//   setTimeout(() => {
//     let sub = price * quantity;
//     let gst = (sub * 18) / 100;
//     let final = sub + gst;

//     callback(sub, gst, final);
//   }, 2000);

//   // Your logic
// }

// function printInvoice(subtotal, GST, finalAmount) {
//   console.log("Subtotal: ", subtotal);
//   console.log("GST: ", GST);
//   console.log("Final Amount: ", finalAmount);
// }

// console.log("Order received");

// processOrder(1000, 3, printInvoice);

// console.log("Waiting for invoice");

// // question 3

// function fetchUser(callback) {
//   setTimeout(() => {
//     callback("User fetched");
//   }, 3000);
// }

// function fetchProducts(callback) {
//   setTimeout(() => {
//     callback("Products fetched");
//   }, 1000);
// }

// function fetchOrders(callback) {
//   setTimeout(() => {
//     callback("Orders fetched");
//   }, 2000);
// }

// function displayResult(value) {
//   console.log(value);
// }

// console.log("Server started");

// fetchUser(displayResult);
// fetchProducts(displayResult);
// fetchOrders(displayResult);

// console.log("All requests initiated");

// // question 4

// function getUser(id, callback) {
//   setTimeout(() => {
//     let user = {
//       id: id,
//       name: "Omm",
//     };
//     console.log("User recieved: ", user.name);
//     console.log("Fetching profile...");

//     callback(user);
//   }, 2000);
// }

// function getProfile(user, callback) {
//   setTimeout(() => {
//     let profile = {
//       id: user.id,
//       name: user.name,
//       role: "Developer",
//       company: "TCS",
//     };
//     console.log("Profile received:");

//     callback(profile);
//   }, 1000);
// }

// function display(obj) {
//   console.log(obj);
// }
// console.log("Fetching user...");

// getUser(101, (user) => {
//   getProfile(user, display);
// });

// // question 5

// function login(username, password, callback) {
//   console.log("Logging in....");

//   setTimeout(() => {
//     let user = {
//       username: username,
//       password: password,
//       authenticated: true,
//     };
//     console.log("Login successful");

//     callback(user);
//   }, 2000);
// }

// function getDashboard(user, callback) {
//   console.log("Loading dashboard...");

//   setTimeout(() => {
//     let dashboard = {
//       userId: 101,
//       welcomeMessage: user.username,
//       notifications: 5,
//     };
//     callback(dashboard.welcomeMessage, dashboard.notifications);
//   }, 1000);
// }

// function greetUser(msg, notif) {
//   console.log("Welcome: ", msg);
//   console.log("notification :", notif);
// }

// login("Omm", "abcd", (user) => {
//   getDashboard(user, greetUser);
// });

// // question 6

// function createOrder(product, quantity, callback) {
//   console.log("Creating order ...");

//   setTimeout(() => {
//     let order = {
//       orderId: 101,
//       product: product,
//       quantity: quantity,
//       amount: 100000,
//     };
//     console.log("Order created");

//     callback(order);
//   }, 2000);
// }

// function processPayment(order, callback) {
//   console.log("Processing payment...");

//   setTimeout(() => {
//     let payment = {
//       paymentId: 501,
//       paymentOrderId: order.orderId,
//       amount: order.amount,
//       status: "Success",
//     };
//     console.log("Payment successful");

//     callback(payment);
//   }, 3000);
// }

// function generateInvoice(payment, callback) {
//   console.log("Generating invoice...");

//   setTimeout(() => {
//     let invoice = {
//       invoiceId: 901,
//       orderId: payment.paymentOrderId,
//       paymentId: payment.paymentId,
//       total: payment.amount,
//     };

//     console.log("Invoice generated");

//     callback(invoice);
//   }, 1000);
// }

// function printInvoice(invoice) {
//   console.log(invoice);
// }

// createOrder("Laptop", 5, (order) => {
//   processPayment(order, (payment) => {
//     generateInvoice(payment, printInvoice);
//   });
// });

// // qustion 7

// function createTaskManager() {
//   let count = 0;

//   function performTask(taskName, delay, callback) {
//     console.log(taskName, "started...");
//     count++;

//     setTimeout(() => {
//       console.log(taskName, "completed");

//       count--;

//       callback(count);
//     }, delay);
//   }

//   return performTask;
// }

// function countProcess(val) {
//   if (val === 0) {
//     console.log("All processes completed");
//   }
// }

// const performTask = createTaskManager();

// performTask("Download file", 3000, countProcess);
// performTask("Process data", 1000, countProcess);
// performTask("Generate report", 2000, countProcess);
// if (count == 0) {
//   console.log("All process done");
// }

//question 8

function validateCode(callback) {
  console.log("Validating code...");

  setTimeout(() => {
    callback("Code validated");
  }, 1000);
}

function buildProject(callback) {
  console.log("Building project...");

  setTimeout(() => {
    callback("build done");
  }, 2000);
}
function runTests(callback) {
  console.log("RUnning tests ...");

  setTimeout(() => {
    callback("Tests done");
  }, 1000);
}
function deployProject(callback) {
  console.log("Deploying project...");

  setTimeout(() => {
    callback("Project deployed");
  }, 2000);
}
function notifyClient(callback) {
  console.log("Notifying client...");

  setTimeout(() => {
    callback("Client notified");
  }, 1000);
}

function handleValidate(msg) {
  console.log(msg);
  buildProject(handleBuild);
}

function handleBuild(msg) {
  console.log(msg);
  runTests(handleTests);
}

function handleTests(msg) {
  console.log(msg);
  deployProject(handleDeploy);
}

function handleDeploy(msg) {
  console.log(msg);
  notifyClient(handleNotify);
}
function handleNotify(msg) {
  console.log(msg);

  console.timeEnd("execute");
}

console.time("execute");
validateCode(handleValidate);
