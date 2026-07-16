import { success } from 'zod'
import {prismaClient} from '../index.ts'
import addTodoSchema from '../utils/addTodo.ts'
import { Request, Response } from 'express'

const deleteTodo = async (req:Request, res:Response) => {
    // check if data received is proper

    try {

        const deletedObj = await prismaClient.todos.delete({
            where : {
                id : +req.params.id
            }
        })

        res.json({
            data : deletedObj,
            success : true
        })
    } catch (error) {
        res.json(error)
    }
    
}

export default deleteTodo