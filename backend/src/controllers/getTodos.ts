import { success } from 'zod'
import {prismaClient} from '../index.ts'
import addTodoSchema from '../utils/addTodo.ts'
import { Request, Response } from 'express'

const getTodos = async (req:Request, res:Response) => {
    // check if data received is proper

    try {

        const todos = await prismaClient.todos.findMany()

        res.json({
            success:true,
            todos
        })
    } catch (error) {
        res.json(error)
    }
    
}

export default getTodos