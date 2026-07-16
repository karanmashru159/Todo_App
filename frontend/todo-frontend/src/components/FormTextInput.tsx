import type { formTextInputInterface } from "../utils/interfaces/formTextInputInterface.ts"

function FormTextInput(props : formTextInputInterface){
    return (
        <div className="flex flex-col gap-1.5">
            <label htmlFor={props.id} className="text-sm font-medium text-slate-700">{props.label}</label>
            <input value={props.value} onChange={props.onChange}
                className="w-full p-2 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-slate-900"
            type="text" required={props.required} id={props.id}/>
        </div>
    )
}

export default FormTextInput