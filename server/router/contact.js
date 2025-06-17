const express=require('express');
const { Contact, sendEmail } = require('../controller/contactController');
const router=express.Router();

router.post('/contact',Contact);

 router.post('/send-email',sendEmail);
module.exports=router;