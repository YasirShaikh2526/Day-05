const express = require('express');
const app = express();
const notes = [];
app.use(express.json());



app.post('/notes',(req,res)=>{
    notes.push(req.body);
    res.status(200).json({message:"Note added successfully"});
})

app.get('/notes', (req, res) => {
    res.status(200).json({
        notes:notes
    })
});
module.exports = app;