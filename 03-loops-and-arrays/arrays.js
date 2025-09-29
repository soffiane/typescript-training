var sportsOne = ["soccer", "baseball", "football"];
var sportsTwo = ["hockey", "tennis", "golf"];
for (var i = 0; i < sportsOne.length; i++) {
    console.log(sportsOne[i]);
}
for (var _i = 0, sportsTwo_1 = sportsTwo; _i < sportsTwo_1.length; _i++) {
    var sport = sportsTwo_1[_i];
    if (sport === "tennis") {
        console.log("Tennis is my favorite sport!");
    }
    else {
        console.log(sport);
    }
}
