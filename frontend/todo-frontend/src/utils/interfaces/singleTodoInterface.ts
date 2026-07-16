interface singleTodoInterface{
    id : number
    title : string,
    description : string,
    expiryDate : string
}

interface singleTodoProps extends singleTodoInterface {
    onDeleteSuccess : (ele : singleTodoInterface) => void
}

export type {singleTodoInterface,  singleTodoProps}