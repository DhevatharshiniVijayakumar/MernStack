import axios from "axios";
function StudentCRUD(){
    function addUser(){
        axios.post("https://jsonplaceholder.typicode.com/users",{
            name: "Dhevatharashini",
            email: "dhevatharashini@gmail.com"

    })
    .then(response=>console.log("Users:",response.data))
    .catch(error=>console.log(error));
    }
    //Update
    function updateUser(){
        axios.put("https://jsonplaceholder.typicode.com/users/1",{
            name:"Updated Dheva",
            email: "updated@gmail.com"
        })
        .then(response=>console.log("Updated:",response.data))
        .catch(error=>console.log(error));
    }

    //delete
    function deleteUser(){
        axios.delete("https://jsonplaceholder.typicode.com/users/1")
        .then(response=>console.log("Deleted successfully"))
        .catch(error=>console.log(error));
    }
    return(
        <div>
            <h1>Student CRUD Operations</h1>
            <button onClick={addUser}>Add User</button>
            <button onClick={getUsers}>Get Users</button>
            <button onClick={updateUser}>Update User</button>
            <button onClick={deleteUser}>Delete User</button>

        </div>
    )
}
export default StudentCRUD;