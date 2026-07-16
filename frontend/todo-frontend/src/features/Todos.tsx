import SingleTodo from "./SingleTodo.tsx"
import type { todosArrayInterface } from "../utils/interfaces/todosArrayInterface.ts"

function Todos(props : todosArrayInterface){
    return (
        <div className="max-w-4xl mx-auto p-6">
            <h1 className="text-3xl font-bold text-gray-800 mb-6">Todos</h1>
            <div className="flex flex-col gap-3">
            {
                props.todos.map((todo) => (
                    <SingleTodo onDeleteSuccess={props.onDeleteSuccess} title={todo.title} description={todo.description} expiryDate={todo.expiryDate} id={todo.id}/>
                ))
            }
            </div>
        </div>
    )
}

export default Todos