import type { singleTodoInterface } from "./singleTodoInterface";

interface addTodoInterface{
    onAddSuccess : (ele : singleTodoInterface) => void
}

export type {addTodoInterface}