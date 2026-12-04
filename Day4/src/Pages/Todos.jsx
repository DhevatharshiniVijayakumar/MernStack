import { useState, useEffect } from "react";

function Todos() {
    const [todos, setTodos] = useState([]);
    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/todos")
            .then(response => response.json())
            .then(data => setTodos(data))
            .catch(error => console.log(error));
    }, []);
    return (
        <div>
            <h1>Todos List</h1>
            {todos.slice(0,20).map(todo => (
                <div>
                    <p>User ID: {todo.userId}</p>
                    <p>ID: {todo.id}</p>
                    <p>Title: {todo.title}</p>
                    <p>Completed: {todo.completed ? "Yes" : "No"}</p><br></br>
                </div>
            ))}
        </div>
    );
}

export default Todos;