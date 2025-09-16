const dotenv =require('dotenv');
const express =require('express');



dotenv.config({path:'./config/config.env'});
const app = express();


const PORT=process.env.PORT ||9000;

const logger = require('./middlewares/logger');
const errorHandler= require('./middlewares/errorHandler')
app.use(express.json());//attached the middleware
app.use(logger)

const users=require('./routes/users');
// app.use('/api/users',users);
app.use('/api', users);

const products=require('./routes/products');
app.use('/api/products',products)
app.get('/',(req,res)=>{
    
    res.status(200).json({success:true, message:"Welcome to nodejs"});
})
app.use(errorHandler);
app.listen(PORT,()=>{
    console.log(`Running in ${process.env.NODE_ENV} on ${PORT}`);
})

