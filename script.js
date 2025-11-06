// Create two objects
let person1 = {
  name: "Sachin",
  age: 22
};

let person2 = {
  name: "Rahul",
  age: 25
};

// Function to introduce a person
function introduce() {
  console.log(`Hello, I'm ${this.name}, and I'm ${this.age} years old.`);
}

// person1 introduces itself
introduce.call(person1);

// Use call() to make person2 introduce itself
introduce.call(person2);
