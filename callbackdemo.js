//callback function(function inside function) with synchronous execution
console.log("hi");
let prices = [20000, 30000, 50000, 40000];
let newprices = prices.filter((val) => {
  return val > 20000;
});
console.log(newprices);
console.log("hello");
