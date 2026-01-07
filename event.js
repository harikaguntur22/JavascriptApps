//event logic
function buttonresult() {
  alert("Hi");
}
let btnvalue = document.getElementById("demo");
btnvalue.addEventListener("click", buttonresult);
const buttonresult1 = () => {
  alert("hello");
};
let btnvalue1 = document.getElementById("demo1");
btnvalue1.addEventListener("click", buttonresult1);
//dynamic logic
let info_val = document.getElementById("info");
const mousehoverlogic = () => {
  info_val.style.color = "blue";
};
const mouseoutresult = () => {
  info_val.style.color = "";
};
info_val.addEventListener("mousehover", mousehoverlogic);
info_val.addEventListener("mouseout", mouseoutresult);
//on input logic
let input_val = document.getElementById("fname");
let para_val = document.getElementById("sample");
const onInputres = () => {
  let inputInfo = input_val.value;
  para_val.textContent = inputInfo;
};
input_val.addEventListener("input", onInputres);
