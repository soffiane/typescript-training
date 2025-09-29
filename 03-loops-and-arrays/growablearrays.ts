let sportsThree: Array<string> = [];

sportsThree.push("hockey");
sportsThree.push("tennis");
sportsThree.push("golf");

for(let sport of sportsThree){
    if(sport === "tennis"){
        console.log("Tennis is my favorite sport!");
    } else {
        console.log(sport);
    }       
}
console.log(`The array has ${sportsThree.length} elements.`);
