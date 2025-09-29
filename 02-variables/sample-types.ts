let found : boolean = true;
let grade : number = 88.6;
let firstName : string = "John";
let lastName : string = "Doe";
let fullName : string = firstName+" "+lastName;
let age : number = 30;
let sentence : string = `Hello, my name is ${fullName}. 
I am ${age} years old.`;
console.log(found);
console.log(grade);
console.log(fullName);
console.log(sentence);
//exemple avec un template string - ne pas oublier les backticks
console.log(`My name is ${firstName} ${lastName}. I am ${age} years old.`);