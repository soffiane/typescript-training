//le point d'exclamation indique au compilateur que la variable sera initialisée plus tard
//le point d'interrogation indique que le paramètre est optionnel
var Customer = /** @class */ (function () {
    function Customer(firstName, lastName) {
        if (firstName)
            this.firstName = firstName;
        if (lastName)
            this.lastName = lastName;
    }
    Customer.prototype.getFullName = function () {
        return "".concat(this.firstName, " ").concat(this.lastName);
    };
    return Customer;
}());
var myCustomer = new Customer("John", "Doe");
console.log(myCustomer.getFullName());
var myOtherCustomer = new Customer();
myOtherCustomer.firstName = "Jane";
myOtherCustomer.lastName = "Smith";
console.log(myOtherCustomer.getFullName());
