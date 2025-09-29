let sportsOne: string[] = ["soccer","baseball","football"];
let sportsTwo: Array<string> = ["hockey","tennis","golf"];

for(let i=0;i<sportsOne.length;i++){
    console.log(sportsOne[i]);
}

for(let sport of sportsTwo){
    if(sport === "tennis"){
        console.log("Tennis is my favorite sport!");
    } else {
        console.log(sport);
    }
    
}