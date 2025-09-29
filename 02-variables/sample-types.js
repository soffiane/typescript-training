var found = true;
var grade = 88.6;
var firstName = "John";
var lastName = "Doe";
var fullName = firstName + " " + lastName;
var age = 30;
var sentence = "Hello, my name is ".concat(fullName, ". \nI am ").concat(age, " years old.");
console.log(found);
console.log(grade);
console.log(fullName);
console.log(sentence);
//exemple avec un template string - ne pas oublier les backticks
console.log("My name is ".concat(firstName, " ").concat(lastName, ". I am ").concat(age, " years old."));
