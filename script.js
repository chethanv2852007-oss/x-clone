const takenHandles = ["admin", "user", "test"];
const users = [
  { handle: "admin", password: "admin123", name: "Admin Account", bio: "Admin account for testing purposes", following: ["user", "test"] },
  { handle: "user", password: "user123", name: "User Account", bio: "User account for testing purposes", following: ["admin"] },
  { handle: "test", password: "test123", name: "Test Account", bio: "Test account for testing purposes", following: ["admin"] }
];
const suggestedAccounts = [
  { handle: "admin", name: "Admin Account", bio: "Admin account for testing purposes" },
  { handle: "user", name: "User Account", bio: "User account for testing purposes" },
  { handle: "test", name: "Test Account", bio: "Test account for testing purposes" }
];
let followedAccounts = [];
let currentHandle = "";
let currentPassword = "";

const loginBox = document.querySelector("#loginBox");
const signupBox = document.querySelector("#signupBox");
const onboardingBox = document.querySelector("#onboardingBox");
const homeBox = document.querySelector("#homeBox");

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
  event.preventDefault();
  const username = document.querySelector("#loginUsername").value.trim();
  const password = document.querySelector("#loginPassword").value;
  const loginErrorText = document.querySelector("#loginError");
  let foundUser = null;

  for (let i = 0; i < users.length; i++) {
    if (users[i].handle.toLowerCase() === username.toLowerCase() && users[i].password === password) {
      foundUser = users[i];
      break;
    }
  }

  if (foundUser === null) {
    loginErrorText.textContent = "Invalid username or password.";
    return;
  }

  loginErrorText.textContent = "";
  currentHandle = foundUser.handle.toLowerCase();
  loginBox.classList.add("hidden");
    homeBox.classList.remove("hidden");
    showPosts();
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
  event.preventDefault();
  const username = document.querySelector("#signupUsername").value.trim();
  const password = document.querySelector("#signupPassword").value;
  const errorText = document.querySelector("#signupError");

  if (takenHandles.includes(username.toLowerCase())) {
    errorText.textContent = "Username is already taken.";
    return;
  }

  errorText.textContent = "";
  takenHandles.push(username.toLowerCase());
  users.push({ handle: username.toLowerCase(), password: password, name: username, bio: "This is a new user account.", following: [] });
  currentHandle = username.toLowerCase();
  currentPassword = password;
  document.querySelector("#currentHandle").textContent = "@" + currentHandle;
  signupBox.classList.add("hidden");
  onboardingBox.classList.remove("hidden");
  console.log(username, password);
});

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
    <div>
      <strong>${account.name}</strong>
      <span>@${account.handle}</span>
      <p>${account.bio}</p>
    </div>
    <button type="button" class="follow-btn" data-handle="${account.handle}">Follow</button>
  `;

  const followBtn = accountDiv.querySelector("button");
  followBtn.addEventListener("click", function () {
    if (followedAccounts.includes(account.handle)) {
      followedAccounts = followedAccounts.filter(function (handle) {
        return handle !== account.handle;
      });
      followBtn.textContent = "Follow";
    } else {
      followedAccounts.push(account.handle);
      followBtn.textContent = "Following";
    }
  });

  suggestionsBox.appendChild(accountDiv);
});

const onboardingForm = document.querySelector("#onboardingForm");
onboardingForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const user = getCurrentUser();
  user.name = document.querySelector("#displayName").value.trim();
  user.bio = document.querySelector("#bio").value.trim();
  user.following = followedAccounts.slice();   // slice() makes a copy of the list

  followedAccounts = [];                       // reset for the next sign up
  const followBtns = document.querySelectorAll(".follow-btn");
  for (let i = 0; i < followBtns.length; i++) {
    followBtns[i].textContent = "Follow";
  }

  onboardingBox.classList.add("hidden");
  homeBox.classList.remove("hidden");
  showPosts();
}); 