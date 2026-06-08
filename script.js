const inputName = document.getElementById("name")
  const inputEmail = document.getElementById("email")
  const outputName = document.getElementById("outputName");
  const outputEmail = document.getElementById("outputEmail");


function output_data(event) {
  event.preventDefault();
  const inputName = document.getElementById("name")
  const inputEmail = document.getElementById("email")
  const outputName = document.getElementById("outputName");
  const outputEmail = document.getElementById("outputEmail");

  // Save values to localStorage
  localStorage.setItem("inputName", inputName.value);
  localStorage.setItem("inputEmail", inputEmail.value);

  // Update page output
  outputName.textContent = inputName;
  outputEmail.textContent = inputEmail;

  // Log saved values in browser console
  console.log("Saved name:", localStorage.getItem("inputName"));
  console.log("Saved email:", localStorage.getItem("inputEmail"));

//output session 
console.log(sessionStorage);
//save data
sessionStorage.setItem('name', inputName.value);
sessionStorage.setItem('email', inputEmail.value);


}

// On page load, display any previously stored values
window.addEventListener("DOMContentLoaded", () => {
  const savedName = localStorage.getItem("inputName");
  const savedEmail = localStorage.getItem("inputEmail");
  const outputName = document.getElementById("outputName");
  const outputEmail = document.getElementById("outputEmail");

  if (savedName) {
    outputName.textContent = savedName;
    console.log("Loaded name from localStorage:", savedName);
  }
  if (savedEmail) {
    outputEmail.textContent = savedEmail;
    console.log("Loaded email from localStorage:", savedEmail);
  }
});

//save data to localStorage when the form is submitted

localStorage.setItem("name", inputName);
localStorage.setItem("email", inputEmail);

var keys=localStorage.key(1); // returns the name of the first key in localStorage
console.log("First key in localStorage:", keys);
 
JSON.parse(localStorage.getItem(name));
