function validateForm() {
  // Fetch values from the form
  let uname = document.getElementById("username").value;
  let upass = document.getElementById("password").value;
  let cnfpass = document.getElementById("Confirm").value;
  let gen = document.getElementById("gender").value;
  let phonenum = document.getElementById("phone").value;
  let dateofbirth = document.getElementById("dob").value;
  let adds = document.getElementById("address").value;
  let quali = document.getElementById("qualification").value;
  let courses = document.getElementById("skills").value;
  let shifts = document.getElementById("shift").value;
  let resume = document.getElementById("resume").value;
  let regexp = /[a-z][A-Z]/;
  let regexp1 = /[0-9]{10}/;
  if (uname == "") {
    alert("Please! Enter your username");
    return false;
  }
  if (upass == "") {
    alert("Please! Enter your password");
    return false;
  }
  if (upass.length < 8 || upass.length > 12) {
    alert("passsword should be minimum 8 characters");
    return false;
  }
  if (!regexp.test(upass)) {
    alert("password should be in smalls,captial letters");
    return false;
  }
  if (cnfpass == "") {
    alert("please re enter password");
    return false;
  }
  if (cnfpass != upass) {
    alert("password should match!!");
    return false;
  }
  if (gen == "") {
    alert("please enter your gender");
    return false;
  }
  if (phonenum == "") {
    alert("enter phone number");
    return false;
  }
  if (!regexp1.test(phonenum)) {
    alert("invalid phone number");
    return false;
  }
  if (dateofbirth == "") {
    alert("please enter your Date Of Birth");
    return false;
  }
  if (adds == "") {
    alert("please enter valid address");
    return false;
  }
  if (quali == "") {
    alert("please select your Qualification");
    return false;
  }
  if (courses == "") {
    alert("please select the skills what you have done");
    return false;
  }
  if (shifts == "") {
    alert("please choose a shift which you prefered");
    return false;
  }
  if (resume == "") {
    alert("please add your reusme");
    return false;
  } else {
    alert("Registration Successful!");
    window.location.href = "login.html";
  }
  return true;
}
