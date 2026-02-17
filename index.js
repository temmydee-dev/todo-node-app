const express = require('express')
const app = express()


// Middleware to parse JSON
app.use(express.json());
const PORT = 3000;

// In-memory data store for todos
let todos = [
    {id: 1, task: "Learn Express", completed: false},
    {id: 2, task: "Build API", completed:false},
]

// ROUTE

// home or default route
app.get("/", (req, res) =>{
    res.json(todos)
})

// get all todos 
app.get('/todos', (req, res) => {
    console.log("I was clicked")
    res.json(todos)
})

// get todo by id
app.get('/todos/:id', (req, res) =>{
    const {id} = req.params;
    const todo = todos.find(todo => todo.id === parseInt(id));
    if(!todo) return res.status(404).send("Todo not Found");
    res.json(todo); 

})

// add new todo
app.post('/todos', (req, res) => {
    
    const newTodo = {
        id: todos.length + 1,
        task: req.body.task,
        completed: req.body.completed || false
    }

    todos.push(newTodo);
    res.status(201).json(newTodo);
})

// update or edit todo
app.put("/todos", (req, res) => {
    const {id, task, completed} = req.body;

    const todo = todos.find(t => t.id === parseInt(id));
    if(!todo) return res.status(404).send("Todo not found"); 

    todo.task = task || todo.task;
    todo.completed = completed !== undefined ? completed : todo.completed;

    res.json(todo);

})  

// Delete Request/endpoint
app.delete('/todos/:id', (req, res) =>{
    const idFromParams = req.params.id;
    const index = todos.findIndex(t => t.id === parseInt(idFromParams));

    if(index === -1) return res.status(404).send("Todo Not Found");

    const deletedTodo = todos.splice(index, 1);
    res.json(deletedTodo);
})


// run server
app.listen(PORT, () => {
    // localhost IP is: 127.0.0.1
    console.log(`Server is running on http://127.0.0.1:${PORT}`)
})
