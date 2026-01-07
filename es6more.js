//multi line sstring
///backtick
let info = `welcome to IT
welcome to vignan
welcome to mern stack`;
console.log(info);
//string interpolation
let fname = "harika";
let lname = "guntur";
console.log(`${fname} ${lname}`);
//array destructing
let pnames = ["realme", "lg", "vivo"];
let [brand1, brand2, brand3] = pnames;
console.log(brand1);
console.log(brand2);
console.log(brand3);
//object destructing
const movieinfo = {
  moviename: "bahubali",
  heroname: "prabhas",
  director: "rajamouli",
};
let { movie, hero, director } = movieinfo;
console.log(movie);
console.log(hero);
console.log(director);
