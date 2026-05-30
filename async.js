// it calls the call back function after 1 second and passes the string "peanut butter" to it
function fetchData(callBack) {
  setTimeout(() => {
    callBack("peanut butter");
  }, 1000);
}

// fumction that returns a promise that resolves to "peanut butter" after 1 second
// function fetchDataPromise() {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       resolve("peanut butter");
//     }, 1000);
//   });
// }

function fetchDataPromise() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      reject("peanut butter");
    }, 1000);
  });
}
module.exports = { fetchData, fetchDataPromise };
