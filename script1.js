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
const posts=[{id: 1, handle: "@admin", name: "Admin Account", content: "This is the first post.", likes: 3}, {id: 2, handle: "@user", name: "User Account", content: "Hello, world!", likes: 5}, {id: 3, handle: "@test", name: "Test Account", content: "Testing 1, 2, 3...", likes: 2}];
function showPosts() {
  const feedBox = document.querySelector("#feed");
  feedBox.innerHTML = ""; // Clear existing posts
for(let i=0; i<posts.length; i++){
  const post = posts[i];
  feed.innerHTML += `
    <strong>${post.handle}</strong> 
    <p>${post.content}</p>
    <button type="button">Likes: ${post.likes}</button>
  `;
}
}
showPosts();
const postBtn = document.querySelector("#postButton");
postBtn.addEventListener("click", function () {
  const content = box.value.trim();
    if (content.length === 0 || content.length > 280) return;

posts.unshift({id: Date.now(), handle: `@${currentHandle}`, content: content, likes: 0});
showPosts();
box.value = "";
charCount = 0;
leftChar.textContent = `${charCount}/280`;
});