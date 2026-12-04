import express from "express";
import cors from cors;
const app=express();
const PORT=5001
app.use(cors({
    origin:"http://localhost:5173/",
    mrthods:["GET","POST","PUT","DELETE"],
    allowedHeaders:["Content-type"]
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.get("/",(req,res)=>{
    res.send("Good Morning to EveryOne Hiii");
});
app.listen(PORT,()=>{
    console.log('Server running on port ${PORT}');
});
//Temporary task data
let tasks =[
    {
        id:1,
        college: "SECE",
        title: "Learn React",
        status: "Pending"
    },
    {
        id:2,
        college:"SECE",
        title:"Leran Express",
        status:"Completed"
    },
    {
        id:3,
        college:"SECE",
        title:"Leran Express",
        status:"Pending"
    }
]
//GET all tasks
app.get("/api/tasks",(req,res)=>{
    res.status(200).json(tasks);
});

//GET one task
app.get("/api/tasks/:id",(req,res)=>{
    const id=Number(req.params.id);
    const task=tasks.find(task=>task.id==id);
    if(!task){
        return res.status(404).json({
            message:"Task not Found"
    });
    }
    res.status(200).json(task);
})
//POST
app.post("/api/tasks", (req, res) => {
    console.log("Request Body:", req.body);
    const { title,college, status } = req.body || {};
    if (!title || typeof title !== "string" || !title.trim()) {
        return res.status(400).json({
            message: "Valid task title is required"
        });
    }
    const newTask = {
        id: Date.now(),
        college: college.trim(),
        title: title.trim(),
        status: status || "Pending"
    };
    tasks.push(newTask);
    res.status(201).json({
        message: "Task created successfully",
        task: newTask
    });
});

app.put("/api/tasks/:id", (req, res) => {

    const id = Number(req.params.id);

    const task = tasks.find(task => task.id === id);

    if (!task) {
        return res.status(404).json({
            message: "Task not found"
        });
    }

    const { title, status, college } = req.body || {};

   
    if (title !== undefined) {
        if (typeof title !== "string" || !title.trim()) {
            return res.status(400).json({
                message: "Valid task title is required"
            });
        }

        task.title = title.trim();
    }

    if (status !== undefined) {
        task.status = status;
    }

   
    if (college !== undefined) {
        if (typeof college !== "string" || !college.trim()) {
            return res.status(400).json({
                message: "Valid college name is required"
            });
        }

        task.college = college.trim();
    }

    res.status(200).json({
        message: "Task updated successfully",
        task: task
    });
});



// Delete a task using its title
app.delete("/api/tasks/title/:title", (req, res) => {

    const title = decodeURIComponent(req.params.title);

    const taskIndex = tasks.findIndex(
        task => task.title.toLowerCase() === title.toLowerCase()
    );

    if (taskIndex === -1) {
        return res.status(404).json({
            message: "Task not found"
        });
    }

    const deletedTask = tasks.splice(taskIndex, 1)[0];

    res.status(200).json({
        message: "Task deleted successfully",
        deletedTask: deletedTask
    });
});

app.listen(PORT,()=>{

    console.log('Server running on http://localhost:${PORT');
});