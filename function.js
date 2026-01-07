//arrow function simple example
const printNumbers = (a, b, ...c) => {
  //rest parameters
  console.log(a);
  console.log(b);
  console.log(c);
};
printNumbers(10, 20, 30, 40, 50);

//default parameters
const addNums = (a, b = 20) => {
  console.log(a + b);
};
addNums(10, 50);
