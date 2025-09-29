for (var i = 0; i < 5; i++) {
    console.log(i);
    console.log("i is now ".concat(i));
}
var names = ["Alice", "Bob", "Charlie"];
for (var _i = 0, names_1 = names; _i < names_1.length; _i++) {
    var name_1 = names_1[_i];
    console.log(name_1);
    console.log("name is now ".concat(name_1));
}
var nums = [10, 20, 30, 40, 50];
var sum = 0;
for (var i = 0; i < nums.length; i++) {
    console.log(nums[i]);
    sum += nums[i];
}
console.log("The sum is ".concat(sum));
console.log("The average is ".concat(sum / nums.length));
