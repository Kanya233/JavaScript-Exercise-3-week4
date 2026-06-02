
// TODO: Create a global variable called globalCount
var globalCount = 5;
function myFunction() {
}
console.log(globalCount);
// TODO: Create a function that demonstrates local scope
function localScope() {
  let cityName = "Montana";
  console.log(cityName);
}
localScope();

// TODO: Create a function that tries to modify both variables
function modifybothvar(){
  globalCount = 7;
  cityName = "New York";
  console.log(globalCount);
  console.log(cityName);
}
modifybothvar();

// TODO: Create a Student constructor function

function student(firstName,lastName,age,course) {
  this.firstName = firstName;
  this.lastName = lastName;
  this.age = age;
  this.course  = course;
}

// TODO: Create several student instances 
const student1 = new student("Butsha", "Tengwa", 19, "B.Com");
const student2 = new student("Anna","Rally", 23, "B.Sc");
const student3 = new student("Eve", "Julius", 20, "LLB");

console.log(student1);
console.log(student2);
console.log(student3);

// TODO: Create an object literal with nested properties
 const about_me = {
  name: "Sally",
  age: 23,
  race:"Black",
  mycars:{
    car1: "BMW",
    car2: "FORD",
  }
}
console.log(about_me);
 
