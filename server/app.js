const express=require('express');
const app=express();
const cors=require('cors');
const dotenv=require('dotenv');
const path=require('path');
const connectDatabase=require('./config/connectdatabase');
dotenv.config({path:path.join(__dirname,'config','config.env')});

connectDatabase();
app.use(cors());

const contact=require('./router/contact')
app.use(express.json());
app.use('/api',contact);
app.listen(process.env.PORT,()=>{
    console.log(`server listening to port ${process.env.PORT} in ${process.env.NODE_ENV}`)
})