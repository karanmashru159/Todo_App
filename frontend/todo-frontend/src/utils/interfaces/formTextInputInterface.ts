interface formTextInputInterface{
    label : string,
    required : boolean,
    id:string,
    onChange : (e: React.ChangeEvent<HTMLInputElement>) => void,
    value : string
}

export type {formTextInputInterface};