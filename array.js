//literal syntax
let pnames = ["realme", "lg", "samsung", "vivo"];
//object syntax
let prices = new Array(20000, 30000, 50000, 40000);
console.log(pnames[2]);
for (let names of pnames) {
  console.log(names);
}
//for each method
let productNames = pnames.forEach((val) => {
  console.log(val);
});
// to add push,unshift,splice
pnames.push("poco");
console.log(pnames);
//unshift
pnames.unshift("oppo");
console.log(pnames);
//splice
pnames.splice(2, 0, "oneplus", "apple");
console.log(pnames);
//to remove pop,shift,splice
pnames.pop(); //removes last index
console.log(pnames);
pnames.shift(); //removes first index
console.log(pnames);
pnames.splice(2, 1); //remove value which u want
console.log(pnames);
//to get portion of array values
//slice method
console.log(pnames.slice(2, 4));
console.log(pnames.slice(-4, -2));
// to sort
prices.sort();
console.log(prices);
prices.reverse();
console.log(prices);
// to update
pnames[2] = "iqoo";
console.log(pnames);
//to concat
let pnames1 = ["lenovo", "hp"];
console.log(pnames.concat(pnames1));

// new technique spread operation
let branch = [...pnames, ...pnames1];
console.log(branch);
// array advanced methods
//reduce method
let sum = prices.reduce((tot, val) => {
  return tot + val;
});
console.log(sum);
//map method
let offerPrice = prices.map((val) => {
  return val - 4000;
});
console.log(offerPrice);
// i need to explore more
