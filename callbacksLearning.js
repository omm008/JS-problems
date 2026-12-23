//question 1
function getEmployee(id, callback) {
  setTimeout(() => {
    let employee = {
      id: id,
      name: "Omm",
      salary: 30000,
    };

    callback(employee);
  }, 2000);
}

function printObj(obj) {
  console.log(obj);
}

let employee = getEmployee(101, printObj);

console.log(employee);
