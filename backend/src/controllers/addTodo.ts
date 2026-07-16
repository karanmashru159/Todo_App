import { success } from 'zod'
import {prismaClient} from '../index.ts'
import addTodoSchema from '../utils/addTodo.ts'
import { Request, Response } from 'express'

const addTodo = async (req:Request, res:Response) => {
    // check if data received is proper

    try {
        const validatedObj = addTodoSchema.parse(req.body)

        const addedObj = await prismaClient.todos.create({
            data : validatedObj
        })

        res.json({
            data : addedObj,
            success : true
        })
    } catch (error) {
        res.json(error)
    }
    
}

export default addTodo