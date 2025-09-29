var sportsThree = [];
sportsThree.push("hockey");
sportsThree.push("tennis");
sportsThree.push("golf");
for (var _i = 0, sportsThree_1 = sportsThree; _i < sportsThree_1.length; _i++) {
    var sport = sportsThree_1[_i];
    if (sport === "tennis") {
        console.log("Tennis is my favorite sport!");
    }
    else {
        console.log(sport);
    }
}
console.log("The array has ".concat(sportsThree.length, " elements."));
