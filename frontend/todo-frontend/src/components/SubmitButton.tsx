import type { submitButtonInterface } from "../utils/interfaces/submitButtonInterface.ts"

function SubmitButtomTsx(props : submitButtonInterface){
    return (
        <button className="w-full mt-2 py-2.5 bg-slate-900 text-white font-medium rounded-lg hover:bg-slate-800 transition-colors">
            {props.display}
        </button>
    )
}

export default SubmitButtomTsx