//js validation
function validate() {
  //request data gathering logic
  let uname = document.getElementById("username").value;
  let pname = document.getElementById("password").value;
  let cnfpass = document.getElementById("password").value;
  let phonenum = document.getElementById("phone").value;
  let regexp = /[a-z]/;
  let regexp1 = /[0-9]{10}/;
  //form validation logic
  if (uname == "") {
    alert("boss please enter username");
    return false;
  }
  if (pname == "") {
    alert("boss please enter the password");
    return false;
  }
  if (pname.length < 8 || pname.length > 12) {
    alert("password should be minimum 8 characters,maximum 12 characters");
    return false;
  }
  if (regexp.test(pname)) {
    alert("password combination of small,caps letters");
    return false;
  }
  if (cnfpass == "") {
    alert("please re enter password");
    return false;
  }
  if (cnfpass != pname) {
    alert("password should match!!");
    return false;
  }
  if (phonenum == "") {
    alert("please enter mobile number");
    return false;
  }
  if (!regexp1.test(phonenum)) {
    alert("enter valid number");
    return false;
  }
  return true;
}
