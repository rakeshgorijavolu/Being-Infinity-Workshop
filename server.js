const express = require("express");
const app = express();
const port = process.env.PORT || 3000;
app.use(express.static("frontend"));
app.use(express.json());

const users = [
    {
        "id": 1,
        "name": "Kishan",
        "image":"maleCharacter.jpg",
        "gender": "Male"
    },
    {
        "id": 2,
        "name": "Khushi",
        "image":"femaleCharacter.jpg",
        "gender": "Female"
    }
];
var newId=3;
app.get("/api/users",function(req,res){
    res.status(200).json(users);
});
function findIndex(id){
    for(var i=0;i<users.length;i++){
    if(users[i].id==id){
        return i;
    }
}
    return -1;
}
app.get("/api/users/randomuser",function(req,res){
    if(users.length==0){
        return res.status(404).json({"message":"No user found"});
    }
    const rand = Math.floor(Math.random()*users.length);
    return res.status(200).json(users[rand]);
})
app.get("/api/users/:id",function(req,res){
    var id=Number(req.params.id);
    var index=findIndex(id);
    if(index==-1){
        res.status(400).json({"message":"User not found"});
    }
    return res.status(200).json(users[index]);
})
app.post("/api/users",function(req,res){
    if(!req.body.name){
        res.status(400).json({"message":"name is required"})
    }
    if(!req.body.gender){
        res.status(400).json({"message":"gender is required"})
    }
    if(!req.body.image){
        res.status(400).json({"message":"image url is required"})
    }
    const newUser={
        "id":newId++,
        "name":req.body.name,
        "gender":req.body.gender,
        "image":req.body.image
    };
users.push(newUser);
return res.status(201).json({
    "message":"user created successfully",newUser:newUser
});
});
app.patch("/api/users/:id",function(req,res){
    var id=Number(req.params.id);
    var index=findIndex(id);
    if(index==-1){
        return res.status(404).json({"message":"User not found"});
    }
    if(req.body.name){
        users[index].name = req.body.name;
    }
    if(req.body.gender){
        users[index].gender=req.body.gender;
    }
    if(req.body.image){
        users[index].image=req.body.image;
    }
    return res.status(200).json({"message":"User updated successfully"});
})
app.delete("/api/users/:id",function(req,res){
    var id=Number(req.params.id);
    var index=findIndex(id);
    if(index==-1){
        return res.status(404).json({"message":"User not found"});
    }
    users.splice(index,1);
    return res.status(200).json({"message":"Deleted Successfully"});
})
app.listen(port,function(){
    console.log("Server is Running on Port : http://localhost:"+port);
});