// const myHeading = document.querySelector("h1");
// myHeading.textContent = "Hello world!";
// let myVariable = "Bob";
// myVariable = "Tim";
// let iceCream = "chocolate";
// if (iceCream === "chocolate") {
//   alert("my favorite is chocolate");
// } else {
//   alert("but my favorite is chocolate");
// }

// function multiply(num1, num2) {
//   let result = num1 * num2
//   return result
// }

// document.querySelector("html").addEventListener("click",
//   () => {
//     alert("don't click")
//   }
// )

const myImage = document.querySelector("img");

myImage.onclick = () => {
  const mySrc = myImage.getAttribute("src");
  if (mySrc === "images/1.jpg") {
    myImage.setAttribute("src", "images/2.png")
  } else {
    myImage.setAttribute("src", "images/1.jpg")
  }
}

let myButton = document.querySelector("button");
let myHeading = document.querySelector("h1");

function setUserName() {
  const myName = prompt("Please enter your name.")
  if (! myName) {
    setUserName();
  } else {
    localStorage.setItem("name", myName)
    myHeading.textContent = `Mozilla is coll, ${myName}`;
  }
}

if (! localStorage.getItem("name")) {
  setUserName();
} else {
  const storedName = localStorage.getItem("name");
  myHeading.textContent = `Mozilla is cool, ${storedName}`;
}

myButton.onclick = () => {
  setUserName();
};