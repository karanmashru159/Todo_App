import type { singleTodoProps } from "../utils/interfaces/singleTodoInterface.ts"
import axios from "axios"

function SingleTodo(props : singleTodoProps)
{
    async function eventHandler(){

        try {
            const res = await axios.delete(`/api/todo/${props.id}`)
            props.onDeleteSuccess(res.data.data)
        } catch (error) {
            console.log(error)
        }
    }

    return (
        <div className="flex flex-col sm:flex-row sm:items-start gap-4 p-4 bg-white border border-gray-100 rounded-xl shadow-sm hover:shadow-md transition-shadow">
      
      {/* Title: Removed truncate, added break-words so long unbroken text doesn't overflow */}
      <div className="font-semibold text-gray-900 w-full sm:w-1/4 break-words pt-1">
        {props.title}
      </div>

      {/* Description: Used flex-1 to take up all remaining middle space, removed truncate */}
      <div className="text-sm text-gray-500 w-full sm:flex-1 break-words pt-1">
        {props.description}
      </div>

      {/* Date & Button Container: Keeps them grouped on the right for desktop, spaced nicely on mobile */}
      <div className="flex items-center justify-between sm:justify-end gap-4 w-full sm:w-auto">
        <div className="text-sm text-gray-400 whitespace-nowrap">
          {new Date(props.expiryDate).toLocaleDateString()}
        </div>

        <button onClick={eventHandler}
          className="text-red-500 hover:bg-red-50 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap"
        >
          Delete
        </button>
      </div>

    </div>
    )
}

export default SingleTodo