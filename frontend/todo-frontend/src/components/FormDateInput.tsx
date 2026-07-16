import type { formDateInputInterface } from "../utils/interfaces/formDateInputInterface.ts"

function FormDateInput(props : formDateInputInterface){
    return (
        <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-slate-700" htmlFor={props.id}>{props.label}</label>
            <input value={props.value} onChange={props.onChange}
                className="w-full p-2 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-slate-900"
             type="date" required={props.required} id={props.id}/>
        </div>
    )
}

export default FormDateInput