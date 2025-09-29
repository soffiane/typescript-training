for(let i=0;i<5;i++){
    console.log(i)
    console.log(`i is now ${i}`);
}

let names : string[] = ["Alice","Bob","Charlie"];
for(let name of names){
    console.log(name);
    console.log(`name is now ${name}`);
}

let nums : number[] = [10,20,30,40,50];
let sum : number = 0;
for(let i=0;i<nums.length;i++){
    console.log(nums[i]);
    sum += nums[i];
}
console.log(`The sum is ${sum}`);
console.log(`The average is ${sum/nums.length}`);