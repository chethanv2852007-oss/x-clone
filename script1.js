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
const posts=[{id: 1, handle: "@admin", name: "Admin Account", content: "This is the first post.", likes: 3, liked: false}, {id: 2, handle: "@user", name: "User Account", content: "Hello, world!", likes: 5, liked: false}, {id: 3, handle: "@test", name: "Test Account", content: "Testing 1, 2, 3...", likes: 2, liked: false}];
function showPosts() {
  const feedBox = document.querySelector("#feed");
  feedBox.innerHTML = ""; // Clear existing posts
for(let i=0; i<posts.length; i++){
  const post = posts[i];
  console.log(post);
  feed.innerHTML += `
  <div class="post">
    <strong>${post.handle}</strong> 
    <p>${post.content}</p>
    <button type="button" class="like-btn" data-id="${post.id}">${post.liked ? "Liked" : "Like"}:${post.likes}</button>;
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



