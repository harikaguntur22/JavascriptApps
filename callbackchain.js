//callback chaining
const studentDetails = () => {
  console.log("studentInfo");
  setTimeout(() => {
    let rollNums = [1, 2, 3, 4];
    console.log(rollNums);
    setTimeout(
      (rollnum) => {
        let data = {
          sname: "Harika",
          qualification: "btech",
        };
        console.log(`student name is ${data.sname} Qualification is ${data.qualification}
        roll num is ${rollnum}`);
      },
      2000,
      rollNums[1]
    );
  }, 2000);
};
studentDetails();
//if we implemented logic with multiple call backs their may be a callback hell problem
