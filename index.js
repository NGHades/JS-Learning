// console.log("Hello, World!");
// console.log("I like hot dogs");

// window.alert('This is an alert!');
// window.alert('AHHHHHHHHHH');

let age;

document.getElementById("mySubmit").onclick = function() {
    age = document.getElementById("myText").value;
    age = Number(age);
    age += 1;
    console.log(age);
}