const express=require("express");
const router =express.Router();
const Todo=require("../models/Todo")

router.post("/",async(req,res)=>
{
    try{
        const saved=await Todo.create({
            text:req.body.text,
            description:req.body.description
        });
    res.json(saved) 
    }
     
    catch{
        res.status(500).json({message:"error"})
    }
});


router.get("/",async(req,res)=>
{
    try{
        const saveTodo=await Todo.find()
res.json(saveTodo);
    }   
    catch{
    res.status(500).json(err)

    }
});
router.delete("/:id",async(req,res)=>{
    try{
        const deleteTodo=await Todo.findByIdAndDelete(req.params.id);
        res.json({message:"Deleted"})
    } catch(err)
    {
        res.status(500).json(err)
         }
})

// UPDATE
router.put("/:id", async (req, res) => {
  try {
    const updated = await Todo.findByIdAndUpdate(
      req.params.id,
      {
        text: req.body.text,
        description: req.body.description,
      },
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(500).json(err);
  }
});
module.exports=router; 
