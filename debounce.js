//debounce logic
//request data gathering logic
const button = document.getElementById("demo");
const pressedText = document.getElementById("simple");
const triggeredText = document.getElementById("sample");
//business logic
let pressedCount = 0;
let triggeredCount = 0;
function debounce(func, delay) {
  let timer;
  return function () {
    clearTimeout(timer);
    timer = setTimeout(() => {
      func();
    }, delay);
  };
}
const debouncedFunction = debounce(() => {
  triggeredCount++;
  triggeredText.innerHTML = "Triggered: " + triggeredCount;
}, 800);

button.addEventListener("click", () => {
  pressedCount++;
  pressedText.innerHTML = "Button Pressed: " + pressedCount;
  debouncedFunction();
});
