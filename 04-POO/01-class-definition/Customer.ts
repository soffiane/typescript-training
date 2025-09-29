//le point d'exclamation indique au compilateur que la variable sera initialisée plus tard
//le point d'interrogation indique que le paramètre est optionnel
class Customer {
    firstName!: string;
    lastName!: string;

    constructor(firstName?: string, lastName?: string) {
        if (firstName) this.firstName = firstName;
        if (lastName) this.lastName = lastName;
    }

    getFirstName(): string {
        return this.firstName;
    }

    getLastName(): string {
        return this.lastName;
    }

    setFirstName(firstName: string) {
        this.firstName = firstName;
    }

    setLastName(lastName: string) {
        this.lastName = lastName;
    }


    getFullName(): string {
        return `${this.firstName} ${this.lastName}`;
    }
}

let myCustomer = new Customer("John", "Doe");
console.log(myCustomer.getFullName());

let myOtherCustomer = new Customer();
myOtherCustomer.setFirstName("Jane");
myOtherCustomer.setLastName("Smith");
console.log(myOtherCustomer.getFullName());

