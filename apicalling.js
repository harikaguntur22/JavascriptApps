//api calling logic with asyncawait
const getTodos = async () => {
  try {
    const result = await fetch("https://jsonplaceholder.typicode.com/todos/");
    const data = await result.json();
    console.log(data);
  } catch (error) {
    console.log(error);
  }
};
getTodos();
