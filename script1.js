function getFollowers(handle) {
  const result = [];
  for (let i = 0; i < users.length; i++) {
    if (users[i].following.includes(handle)) {
      result.push(users[i].handle);
    }
  }
  return result;
}
let charCount = 0;
const leftChar=document.querySelector("#charCount");
const box=document.querySelector("#postInput");
box.addEventListener("input", function () {
  charCount = box.value.trim().length;
  leftChar.textContent = `${charCount}/280`;
  if (charCount > 280) {
    leftChar.style.color = "red";
  } else {
    leftChar.style.color = "black";
  }
});
const posts=[{id: 1, handle: "@admin", name: "Admin Account", content: "This is the first post.", likes: 3, liked: false, bookmarked: false}, {id: 2, handle: "@user", name: "User Account", content: "Hello, world!", likes: 5, liked: false, bookmarked: false}, {id: 3, handle: "@test", name: "Test Account", content: "Testing 1, 2, 3...", likes: 2, liked: false, bookmarked: false}];
function showPosts() {
  const feedBox = document.querySelector("#feed");
  feedBox.innerHTML = ""; // Clear existing posts
for(let i=0; i<posts.length; i++){
  const post = posts[i];
  console.log(post);
  console.log(post.handle, currentHandle);
  let deleteButton="";
  if(post.handle === `@${currentHandle}`){
    deleteButton=`<button type="button" class="delete-btn" data-id="${post.id}">Delete</button>`;
  }
  feedBox.innerHTML += `
  <div class="post">
    <strong>${post.handle}</strong> 
    <p>${post.content}</p>
    <button type="button" class="like-btn" data-id="${post.id}">${post.liked ? "Liked" : "Like"}:${post.likes}</button>;
    <button type="button" class="bookmark-btn" data-id="${post.id}">${post.bookmarked ? "Bookmarked" : "Bookmark"}</button>;
    ${deleteButton};
    <br>
    </div>
  `;
}
const likebuttons = document.querySelectorAll(".like-btn");
console.log(likebuttons.length);
for(let k=0; k<likebuttons.length; k++){
  likebuttons[k].addEventListener("click", function () {
    const id=Number(likebuttons[k].getAttribute("data-id"));
    for(let j=0; j<posts.length; j++){
      if(posts[j].id===id){
        if(posts[j].liked){
        posts[j].likes--;
        posts[j].liked = false;}
        else{
          posts[j].likes++;
          posts[j].liked = true;
        }
        break;
    }
}
    showPosts(); 
  });
}
const bookmarkbuttons = document.querySelectorAll(".bookmark-btn");
for(let m=0; m<bookmarkbuttons.length; m++){
  bookmarkbuttons[m].addEventListener("click", function () {
    const id=Number(bookmarkbuttons[m].getAttribute("data-id"));
    for(let j=0; j<posts.length; j++){
    if(posts[j].id===id){
        if(posts[j].bookmarked){
        posts[j].bookmarked = false;
    }else{
      posts[j].bookmarked = true;
    }
    break;
}
  }
  showPosts();
});
}
 const deleteButtons = document.querySelectorAll(".delete-btn");
  for (let d = 0; d < deleteButtons.length; d++) {
    deleteButtons[d].addEventListener("click", function () {
      const id = Number(deleteButtons[d].getAttribute("data-id"));
      for (let j = 0; j < posts.length; j++) {
        if (posts[j].id === id) {
          posts.splice(j, 1);     // remove 1 post at position j
          break;
        }
      }
      showPosts();
    });
  }
}
showPosts();

const postBtn = document.querySelector("#postButton");
postBtn.addEventListener("click", function () {
  const content = box.value.trim();
    if (content.length === 0 || content.length > 280) return;

posts.unshift({id: Date.now(), handle: `@${currentHandle}`, content: content, likes: 0, liked: false, bookmarked: false});
showPosts();
box.value = "";
charCount = 0;
leftChar.textContent = `${charCount}/280`;
});

const notifications=[{message: "@admin liked your post.", timestamp: "2026-12-01 10:00:00"}, {message: "@user started following you.", timestamp: "2026-12-02 14:30:00"}, {message: "@test mentioned you in a comment.", timestamp: "2026-12-03 09:15:00"}];
function getCurrentUser(){
    for(let i=0; i<users.length; i++){
        if(users[i].handle === currentHandle){
            return users[i];
        }
    }
    return null;
}
function showProfile(){
    const user = getCurrentUser();
    if(user===null) return;
    document.querySelector("#profileAvatar").textContent= user.name.charAt(0).toUpperCase();
    document.querySelector("#profileHandle").textContent = `@${user.handle}`;
    document.querySelector("#profileDisplayName").textContent = user.name;
    document.querySelector("#profileBio").textContent = user.bio;
    document.querySelector("#profileFollowers").textContent = getFollowers(user.handle).length;
    document.querySelector("#profileFollowing").textContent = user.following.length;
   document.querySelector("#followList").classList.add("hidden");
openList = "";
    const profilePostsBox = document.querySelector("#profilePosts");
    profilePostsBox.innerHTML = "";
    for(let i=0; i<posts.length; i++){
        if(posts[i].handle === `@${currentHandle}`){
            profilePostsBox.innerHTML += `<div class="post"><p>${posts[i].content}</p></div>`;
        }
    }
}
function showNotifications(){
    const notificationList = document.querySelector("#notificationList");
    notificationList.innerHTML = "";

    for(let i=0; i<notifications.length; i++){
        notificationList.innerHTML += `<div class="post"><p>${notifications[i].message}<small>${notifications[i].timestamp}</small></p></div>`;
    }
}
function showBookmarks(){
    const bookmarksList = document.querySelector("#bookmarksList");
    bookmarksList.innerHTML = "";
    for(let i=0; i<posts.length; i++){
        if(posts[i].bookmarked){
            bookmarksList.innerHTML += `<div class="post"><strong>${posts[i].handle}</strong><p>${posts[i].content}</p></div>`;
        }
    }
}
function showPage(name){
    const pages = document.querySelectorAll(".page");
    for(let i=0; i<pages.length; i++){
        pages[i].classList.add("hidden");
    }
    document.querySelector(`#${name}Page`).classList.remove("hidden");
    if(name==="profile") showProfile();
    else if(name==="notifications") showNotifications();
    else if(name==="bookmarks") showBookmarks();   
}
const navButtons = document.querySelectorAll(".nav-item");
for(let i=0; i<navButtons.length; i++){
    navButtons[i].addEventListener("click", function () {
        showPage(navButtons[i].getAttribute("data-page"));
    });
}
const editProfileBtn = document.querySelector("#editProfileBtn");
const editProfileForm = document.querySelector("#editProfileForm");

editProfileBtn.addEventListener("click", function () {
  const user = getCurrentUser();
  document.querySelector("#editName").value = user.name;
  document.querySelector("#editBio").value = user.bio;
  editProfileForm.classList.remove("hidden");
});

document.querySelector("#cancelEdit").addEventListener("click", function () {
  editProfileForm.classList.add("hidden");
});

editProfileForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const user = getCurrentUser();
  const newName = document.querySelector("#editName").value.trim();
  if (newName === "") return;

  user.name = newName;
  user.bio = document.querySelector("#editBio").value.trim();
  editProfileForm.classList.add("hidden");
  showProfile();
});

const followListBox = document.querySelector("#followList");

let openList = "";        // "" = none open, otherwise "followers" or "following"

function toggleFollowList(which) {
  // same button clicked again: hide the list
  if (openList === which) {
    followListBox.classList.add("hidden");
    openList = "";
    return;
  }

  const user = getCurrentUser();
  let handles = [];
  let title = "";

  if (which === "followers") {
    handles = getFollowers(user.handle);
    title = "Followers";
  } else {
    handles = user.following;
    title = "Following";
  }

  followListBox.innerHTML = `<h3>${title}</h3>`;
  if (handles.length === 0) {
    followListBox.innerHTML += "<p>No one yet.</p>";
  }
  for (let i = 0; i < handles.length; i++) {
    followListBox.innerHTML += `<p>@${handles[i]}</p>`;
  }

  followListBox.classList.remove("hidden");
  openList = which;
}

document.querySelector("#showFollowersBtn").addEventListener("click", function () {
  toggleFollowList("followers");
});

document.querySelector("#showFollowingBtn").addEventListener("click", function () {
  toggleFollowList("following");
});
