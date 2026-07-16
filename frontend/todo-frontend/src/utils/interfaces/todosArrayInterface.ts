import type { singleTodoInterface } from "./singleTodoInterface"

interface todosArrayInterface{
    todos : singleTodoInterface[],
    onDeleteSuccess : (ele : singleTodoInterface) => void
}

export type {todosArrayInterface}