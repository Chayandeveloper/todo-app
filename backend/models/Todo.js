const mongoose=require("mongoose")
const todoschema=new mongoose.Schema(

    {
        text:{
            type:String,
            required:true,
        },
          description: {
      type: String,
    },

    },{timestamps:true}
);
module.exports=mongoose.model("Todo",todoschema);