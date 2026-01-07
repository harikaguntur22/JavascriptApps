//apicalling logic with asyncawait
const getDetails = async () => {
  //request data gathering logic
  let userid = document.getElementById("userid").value;
  let para = document.getElementById("simple");
  let result = document.getElementById("sample");
  //validation logic
  if (userid == "") {
    alert("please enter userid");
    return;
  }
  para.style.display = "block";
  //bussines logic
  try {
    const [userRes, postRes] = await Promise.all([
      fetch(`https://jsonplaceholder.typicode.com/users/${userid}`),
      fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userid}`),
    ]);
    const userData = await userRes.json();
    const postData = await postRes.json();
    result.innerHTML = `
    <h3>${userData.name}</h3>
    <p>${userData.email}</p>
    <h3>post</h3>
    <ul>
    ${postData.map(
      (item) => `
        <li>${item.title}</li>`
    )}</ul>`;
  } catch (error) {
    result.innerHTML = "<h3>something went wrong</h3>";
  }
};
