const loginPasswordInput = document.querySelector("#loginPassword");
const loginToggleBtn = document.querySelector("#loginToggle");

loginToggleBtn.addEventListener("click", function () {
  if (loginPasswordInput.type === "password") {
    loginPasswordInput.type = "text";
    loginToggleBtn.textContent = "Hide";
  } else {
    loginPasswordInput.type = "password";
    loginToggleBtn.textContent = "Show";
  }
});
const loginForm = document.querySelector("#loginForm");

loginForm.addEventListener("submit", function (event) {
  event.preventDefault();   // stops the page from reloading
  const username = document.querySelector("#loginUsername").value;
  const password = document.querySelector("#loginPassword").value;
  console.log(username, password);
});
const signupPasswordInput = document.querySelector("#signupPassword");
const signupToggleBtn = document.querySelector("#signupToggle");

signupToggleBtn.addEventListener("click", function () {
  if (signupPasswordInput.type === "password") {
    signupPasswordInput.type = "text";
    signupToggleBtn.textContent = "Hide";
  } else {
    signupPasswordInput.type = "password";
    signupToggleBtn.textContent = "Show";
  }
});
const signupForm = document.querySelector("#signupForm");
signupForm.addEventListener("submit", function (event) {
  event.preventDefault();    // stops the page from reloading
  const username= document.querySelector("#signupUsername").value;
   const password = document.querySelector("#signupPassword").value;
  console.log(username, password);
});
const loginBox = document.querySelector("#loginBox");
const signupBox = document.querySelector("#signupBox");
const showSignup = document.querySelector("#showSignup");
const showLogin = document.querySelector("#showLogin");

showSignup.addEventListener("click", function (event) {
  event.preventDefault();
  loginBox.classList.add("hidden");
  signupBox.classList.remove("hidden");
});

showLogin.addEventListener("click", function (event) {
  event.preventDefault();
  signupBox.classList.add("hidden");
  loginBox.classList.remove("hidden");
});