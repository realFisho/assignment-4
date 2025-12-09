const { json } = require("body-parser");
const express=require("express");
const fs=require("node:fs");
const path=require("node:path");
const port=3000;
const app=express();
const usersFile=path.resolve("./users.json")
app.use(express.json());

app.post("/user",(req,res)=>{
    let users=JSON.parse(fs.readFileSync(usersFile,'utf8'))
    const {name,age,email}=req.body;
    const usercheck=users.find(user =>{
        return user.email===email
    })
    if(usercheck)
    {
        return res.status(409).json({message:"email already exists"})
    }else{
        let nextId= Math.max(...users.map(u => u.id)) + 1;
        const newUser={id:nextId,name,age,email}
        users.push(newUser);
        fs.writeFileSync(usersFile,JSON.stringify(users));
        return res.status(201).json({message:"Signed up"})
    }
    
    
})

app.patch("/user/:id",(req,res)=>{
    let users=JSON.parse(fs.readFileSync(usersFile,'utf8'))
    const userid=parseInt(req.params.id);
    const user=users.find(U=>U.id===userid)
   if(!user)
    {
       return res.status(404).json({message:"User not found"})
    }else
    {
        const{name,age,email}=req.body;
        if(name)user.name=name;
        if(age)user.age=age;
        // did not change email to avoid email being used by other user (like in signup)
        fs.writeFileSync(usersFile,JSON.stringify(users))
        return res.status(201).json({message:"User updated successfully"})
    }
    
    
})

app.delete("/user/:id",(req,res)=>{
   let users=JSON.parse(fs.readFileSync(usersFile,'utf8'))
    const userid=parseInt(req.params.id);
    const user=users.find(U=>U.id===userid)
   if(!user)
    {
       return res.status(404).json({message:"User not found"})
    }else
    {
     const index = users.findIndex(u=>u.id===user.id);
     users.splice(index,1);
      fs.writeFileSync(usersFile,JSON.stringify(users))
      return res.status(201).json({message:"User deleted successfully"})
    }
    
})

app.get("/user/getByName",(req,res)=>{
 let users=JSON.parse(fs.readFileSync(usersFile,'utf8'))
 const nameQ=req.query.name;
 const matchedUsers=users.filter(u=>u.name.toLowerCase()===nameQ.toLowerCase())
 if(matchedUsers.length>0){
   return res.status(201).json(matchedUsers)
 }
 else{
    return res.status(404).json({message:"no users found"})
 }
})

app.get("/user",(req,res)=>{
   const users=JSON.parse(fs.readFileSync(usersFile,'utf8'))
    if(users.length>0){
        res.status(201).json(users);
    }else{
        res.status(404).json({message:"no users found"})
    }
})

app.get("/user/filter",(req,res)=>{
    let users=JSON.parse(fs.readFileSync(usersFile,'utf8'))
    const minage=parseInt(req.query.minage);
    const filteredUsers=users.filter(u=>u.age>=minage);
    if(filteredUsers.length>0){
     return res.status(201).json(filteredUsers)

    }else{
     return res.status(404).json({message:"no users found"})

    }
})

app.get("/user/:id",(req,res)=>{
   let users=JSON.parse(fs.readFileSync(usersFile,'utf8'))
   let userid=parseInt(req.params.id);
   let User=users.filter(u=>u.id===userid);
   if(User.length>0){
    res.status(201).json(User);
   }else{
    res.status(404).json({message:"User not found"})
   }
})

app.listen(port,'127.0.0.1',511,()=>{
    console.log(`Server running on port ${port}`);
    
})

