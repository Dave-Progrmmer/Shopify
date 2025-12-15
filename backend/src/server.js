import express from "express";

const app = express();

app.use(express.json())

app.get("/api/health", (req,res)=>{
    res.status(200).json({message:"API is live"})
})

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
