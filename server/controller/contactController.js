const contact=require('../models/contactModel');
const nodemailer=require('nodemailer');
const crypto = require("crypto");
require("dotenv").config();

exports.Contact=async(req,res,next)=>{
    const newContact=new contact({
        firstname:req.body.firstname,
        lastname:req.body.lastname,
        email:req.body.email,
        phonenumber:req.body.phonenumber,
        country:req.body.country,
        questionOne:req.body.questionOne,
        questionTwo:req.body.questionTwo
    });
    await newContact.save();
    return res.status(200).send({message:'contact saved',contact:newContact});
}


//sendmail

exports.sendEmail = async (req, res, next) => {
  try {
    const email = req.body.email;
    const user = await contact.findOne({ email: { $regex: `^${email}$`, $options: 'i' } });

    if (!user) {
      return res.status(404).json({ message: "User not found to reset the email!" });
    }



    const mailTransporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });

    const mailDetails = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: "TECHRAUN",
      html: `
        <html>
        <body>
          <h1>Thank you</h1>
          <p>Dear ${user.firstname || "User"},</p>
          <p>Click the button below to reset your password:</p>
          
          <p>This link is valid for 5 minutes. If you did not request this, please ignore.</p>
          <p>Thanks,<br/>Let's Program Team</p>
        </body>
        </html>
      `
    };

    mailTransporter.sendMail(mailDetails, async (err, data) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ message: "Something went wrong while sending the email" });
      } else {
    

        return res.status(200).json({ message: "Email sent successfully!" });
      }
    });
  } catch (error) {
    console.error("Send email error:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};