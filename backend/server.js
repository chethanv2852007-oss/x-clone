const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const users = [
  { handle: "admin", password: "admin123", name: "Admin Account", bio: "Admin account for testing purposes", following: ["user", "test"] },
  { handle: "user", password: "user123", name: "User Account", bio: "User account for testing purposes", following: ["admin"] },
  { handle: "test", password: "test123", name: "Test Account", bio: "Test account for testing purposes", following: ["admin"] }
];

const posts = [
  { id: 1, handle: "@admin", content: "This is the first post.", likes: 3, liked: false, bookmarked: false },
  { id: 2, handle: "@user", content: "Hello, world!", likes: 5, liked: false, bookmarked: false },
  { id: 3, handle: "@test", content: "Testing 1, 2, 3...", likes: 2, liked: false, bookmarked: false }
];

app.get("/api/posts/feed", function (req, res) {
  res.json(posts);
});
app.post("/api/auth/login", function (req, res) {
    const handle = req.body.handle.trim().toLowerCase();
    const password = req.body.password;
    let foundUser=null;
    for(let i=0; i<users.length; i++){
        if(users[i].handle.toLowerCase()===handle  && users[i].password===password){
            foundUser=users[i];
            break;
        }
    }
    if (foundUser==null) {
        return res.status(401).json({ error: "Invalid username or password" });
    }
    res.json({ handle: foundUser.handle, name: foundUser.name, bio: foundUser.bio });
});
app.post("/api/auth/signup", function(req, res){
    const handle= req.body.handle.trim().toLowerCase();
    const password= req.body.password;
    for(let i=0; i<users.length;i++){
        if(users[i].handle===handle){
            return res.status(400).json({error: "Username is already taken"})
        }
    }
    const newUser={ handle:handle, password:password, name:handle, bio:"", following:[]};
    users.push(newUser);
    //res.status(201).json({message: "User created successfully"});
    res.json({handle: newUser.handle, name: newUser.name, bio:newUser.bio});
})
app.post("/api/posts", function(req, res){
    const content= (req.body.content||"").trim();
    if(content.length===0|| content.length>280){
        return res.status(400).json({error:" Post content must be between 1 to 280 characters"})
    }
    if(!req.body.handle){
        return res.status(400).json({error:"Handle is required"})
    }
    const newPost={
        id: Date.now(),
        handle: "@" + req.body.handle,
        content: content,
        likes: 0,
        liked: false,
        bookmarked: false
    };
    posts.unshift(newPost);
    res.json(newPost);

    });
    app.delete("/api/posts/:id", function(req, res){
        const id= Number(req.params.id);
        for(let i=0; i<posts.length; i++){
            if(posts[i].id===id){
                posts.splice(i,1);
                return res.json({message: "Post deleted successfully"});
            }
        }
    res.status(404).json({error: "Post not found"});
    });
    app.post("/api/posts/:id/like", function(req, res){
        const id= Number(req.params.id);
        for (let i = 0; i < posts.length; i++) {
    if (posts[i].id === id) {
      if (posts[i].liked) {
        posts[i].likes--;
        posts[i].liked = false;
      } else {
        posts[i].likes++;
        posts[i].liked = true;
      }
      return res.json(posts[i]);
    }
  }
  res.status(404).json({ error: "Post not found" });
});
app.post("/api/posts/:id/bookmark", function (req, res) {
  const id = Number(req.params.id);
  for (let i = 0; i < posts.length; i++) {
    if (posts[i].id === id) {
      posts[i].bookmarked = !posts[i].bookmarked;
      return res.json(posts[i]);
    }
  }
  res.status(404).json({ error: "Post not found" });
});
app.listen(3000, function () {
  console.log("Server running on port 3000");
});