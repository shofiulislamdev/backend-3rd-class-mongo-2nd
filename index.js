const express = require('express')
const app = express()
const mongoose = require('mongoose')
const User = require("./model/registrationModel")


app.use(express.json())

mongoose.connect('mongodb+srv://mern2408:6blYSVh59CqkfvXl@cluster0.aouo9qd.mongodb.net/test?appName=Cluster0').then(()=>{
    console.log("Database Connected")
})


app.post('/registration', (req, res)=>{
    const {username, email, password} = req.body
    let user = new User({
        username: username,
        email: email,
        password: password
    }).save()

    // user.save()

    res.send(user)
})



app.get("/userlist", async (req, res)=>{
    let user = await User.find({})
    console.log(user)
    res.send(user)
})



//email er opore base kore ekta data anbo
app.post("/userinfo", async (req, res)=>{
    const {email} = req.body
    let user = await User.findOne({email: email})
    res.send(user)
})


// delete korbo id diye

app.delete('/userdelete', async (req, res)=>{
    const {id} = req.body
    await User.findByIdAndDelete(id)
    res.send("Deleted")
})



app.listen(5000, ()=>{
    console.log("Server Running")
})

