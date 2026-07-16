import AddTodo from "./AddTodo"
import Todos from "./Todos"
import { useEffect } from "react"
import axios from "axios"
import { useState } from "react"
import type { singleTodoInterface } from "../utils/interfaces/singleTodoInterface"

function Body(){

    const [todos, setTodos] = useState<singleTodoInterface[]>([])

    const fetchTodos = async () => {
        try {
            const res = await axios.get('/api/todos')
            setTodos(res.data.todos)
            console.log(todos)
        } catch (error) {
            console.log(error)
        }
    }

    const handleAdd = (newTodo : singleTodoInterface) => {
        setTodos((prevTodos) => [...prevTodos, newTodo])
    }

    const handleDelete = (deletedTodo : singleTodoInterface) => {
        setTodos((prevTodos) => {
            return prevTodos.filter((todo) => todo.id!=deletedTodo.id)
        })
    }

    useEffect(() => {
        fetchTodos()
    }, [])

    return (
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-6 md:gap-8 items-start w-full">
            {/* Todo List Component */}
            {/* Add Todo Form Component */}
            <Todos todos={todos} onDeleteSuccess={handleDelete}/>
            <AddTodo onAddSuccess={handleAdd}/>
        </div>
    )
}

export default Body