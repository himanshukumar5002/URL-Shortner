const express = require('express')
const connectDB = require('./src/config/db')
const app = express() 

const PORT = 8000;
const urlRoutes = require('./src/routes/urlRoutes');
connectDB();
app.use(express.json()); 
app.use('/api', urlRoutes);
app.get('/test', (req, res) => {
    console.log("Test route called!");
    res.send("GET is working");
});
app.listen(PORT , (req,res)=>{
    console.log(`app is listing at port ${PORT}`)
})   


