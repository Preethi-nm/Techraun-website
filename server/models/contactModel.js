const mongoose=require('mongoose');

const contactSchema=new mongoose.Schema(
    {
        firstname:{
            type:String,
            required: true,
        },
        lastname:{
            type:String,
            required: [true, 'Last name is required'],
        },
        email:{
            type:String,
            required:true,
            unique: true
        },
        phonenumber:{
            type:Number,
            required:true
        },
        country:{
            type:String,
            required:true
        },
        questionOne:{
            type:String,
            required:true
        },
          questionTwo:{
            type:String,
            required:true
        }
    },{
        timestamps:true
    }
);
module.exports=mongoose.model('Contact',contactSchema)