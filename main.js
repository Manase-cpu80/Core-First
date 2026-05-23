console.log("Hello, World!");
let name = "Alice";
console.log("My name is " + name);
let age = 30;
console.log("I am " + age + " years old.");
function greet(person) {
    return "Hello, " + person + "!";
}
console.log(greet(name));
let numbers = [1, 2, 3, 4, 5];
let sum = numbers.reduce((acc, num) => acc + num, 0);
console.log("The sum of the numbers is: " + sum);
let person = {
    name: "Bob",
    age: 25,
    greet: function() {
        return "Hi, I'm " + this.name + " and I'm " + this.age + " years old.";
    }
};
console.log(person.greet());
