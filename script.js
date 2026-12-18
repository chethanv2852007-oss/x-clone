const takenHandles = ["admin", "user", "test"];
const suggestedAccounts=[{handle:"admin", name:"Admin Account",bio:"Admin account for testing purposes"},{handle:"user", name:"User Account", bio:"User account for testing purposes"},{handle:"test", name:"Test Account", bio:"Test account for testing purposes"}];
let followedAccounts = [];
let currentHandle=""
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
  const username= document.querySelector("#signupUsername").value.trim();
  const errorText = document.querySelector("#signupError");
  if (takenHandles.includes(username.toLowerCase())) {
  // show error message, then:
  errorText.textContent = "Username is already taken.";
  return;
}
errorText.textContent = ""; // Clear any previous error message
  const password = document.querySelector("#signupPassword").value;
  takenHandles.push(username.toLowerCase());
  currentHandle=username;
  document.querySelector("#currentHandle").textContent = "@" + currentHandle;
  signupBox.classList.add("hidden");
  onboardingBox.classList.remove("hidden");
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
const suggestionsBox = document.querySelector("#suggestedAccounts");
suggestedAccounts.forEach(account => {
  const accountDiv = document.createElement("div");
  accountDiv.classList.add("suggested-account");
  accountDiv.innerHTML = `
   <div> <strong>${account.name}</strong>
    <span>@${account.handle}</span>
    <p>${account.bio}</p>
    </div>
    <button type="button" class="follow-btn" data-handle="${account.handle}">Follow</button>
  `;

   const followBtn = accountDiv.querySelector("button");
   followBtn.addEventListener("click", function () {
   if (followedAccounts.includes(account.handle)) {
    // already following, so unfollow
    followedAccounts = followedAccounts.filter(function (h) {
      return h !== account.handle;
    });
    followBtn.textContent = "Follow";
  } else {
    // not following yet, so follow
    followedAccounts.push(account.handle);
    followBtn.textContent = "Following";
  }})
  suggestionsBox.appendChild(accountDiv);
});