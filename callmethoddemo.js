//call method
const movieInfo = {
  moviedetails: function (rating, review) {
    return this.heroName + " " + this.villanName + " " + rating + " " + review;
  },
};
const bahubali = {
  heroName: "Prabhas",
  villanName: "Rana",
};
//console.log(movieInfo.moviedetails.call(bahubali, 4.5, "good movie"));
//by using apply method
//console.log(movieInfo.moviedetails.apply(bahubali, 4.5, "Good movie"));
//bind method
const movieResult = movieInfo.moviedetails.bind(bahubali, 4.5, "good movie");
console.log(movieResult());
