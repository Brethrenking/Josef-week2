require('dotenv').config();
const express = require('express')
const app = express()
const PORT = process.env.PORT || 3000;

app.use(express.json());

const users = [
    { id: "1", name: "josef",email:"namibia@africa" },
    { id: "2", name: "selma", email:"kambond@gmail.com" }
];

app.get('/', (req, res) => {
  res.send('My Week 2 API!')
})

app.post('/User', (req, res) => {
    const {name , email} = req.body;

    if (!name || !email) {
        return res.status(400).json({
            message: "Name and email are required"
        });
    }
  
    res.json({
        message : `hello, ${name}`
    });

});

app.get('/User/:id',(req,res)=>{
    const Userid =(req.params.id);

    const user = users.find(u=> u.id === Userid);

    if (!user){
        return res.status(404).json9({
            errormessage:"user not found"
        });  
    }

    res.json({
        message : `User Id ${Userid} Profile`
    });
    
})

app.listen(PORT, () => {
  console.log(`app listening on port ${PORT}`)
})