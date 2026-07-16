import { useState } from "react"
import FormDateInput from "../components/FormDateInput"
import FormTextInput from "../components/FormTextInput"
import SubmitButtomTsx from "../components/SubmitButton"
import axios from 'axios'
import type { addTodoInterface } from "../utils/interfaces/addTodoInterface"

function AddTodo(props : addTodoInterface){
    const [title, setTitle] = useState('')
    const [desc, setDesc] = useState('')
    const [date, setDate] = useState('')

    async function eventHandler(e : React.SubmitEvent<HTMLFormElement>){
        e.preventDefault()

        const data = {
            title,
            description : desc,
            expiryDate : date
        }

        try {
            const res = await axios.post("/api/add-todo", data)
            props.onAddSuccess(res.data.data)
            console.log(res.data.data)

            setTitle('')
            setDesc('')
            setDate('')
        } catch (error) {
            console.log(error)
        }
    }

    return (
        <div className="bg-white p-5 sm:p-6 rounded-xl shadow-sm border border-slate-100">
            <h2 className="text-lg font-semibold text-slate-800 mb-5">
                Add New Todo
            </h2>
            <form className="flex flex-col gap-4"  onSubmit={(e) => eventHandler(e)}>
                <FormTextInput value={title} required={true} label="Title" id="title" onChange={(e) => setTitle(e.target.value)}/>
                <FormTextInput value={desc} required={true} label="Description" id="description" onChange={(e) => setDesc(e.target.value)}/>
                <FormDateInput value={date} required={true} label="Expiry Date" id="expiryDate" onChange={(e) => setDate(e.target.value)}/>
                <SubmitButtomTsx display="Add A Todo"/>
            </form>
        </div>
    )
}

export default AddTodo