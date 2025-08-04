const express = require('express');
const connectToDB = require('./connectDB');
const router = require('./router/authrouter');
const app = express();
app.use(express.json());

app.use('/', (req,res,next)=>{
res.send('<h1>Backend</h1>');
});

app.use(router);

app.listen(3000, ()=>{
    console.log("Server started listening");
    connectToDB();
}
 );