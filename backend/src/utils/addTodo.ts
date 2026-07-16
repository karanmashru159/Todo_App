import {z} from 'zod'

const addTodoSchema = z.object({
    title : z.string(),
    description : z.string(),
    expiryDate : z.coerce.date()

})

export default addTodoSchema