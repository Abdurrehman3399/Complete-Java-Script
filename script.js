// Selecting elements

let heading = document.getElementById("heading");
let topic = document.querySelector(".heading-class");
let paragraph = document.getElementById("content");
let button = document.getElementById("btn");

// Print elements in console

console.log(heading);
console.log(topic);
console.log(paragraph);

// Change heading text

heading.innerText = "DOM Demo by Apna College";

// Button click event

button.onclick = function () {

    paragraph.innerHTML =
        "You clicked the button! <br><br>Welcome to JavaScript DOM.";

    paragraph.style.backgroundColor = "lightgreen";
    paragraph.style.color = "black";

    topic.style.backgroundColor = "orange";
    topic.style.color = "white";

    button.innerText = "Clicked!";
};