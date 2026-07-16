import express from 'express'
import type {Express} from 'express'
import router from './routes/router.ts'
import { PrismaPg } from '@prisma/adapter-pg'
import {PrismaClient} from './generated/prisma/client.ts'
import dotenv from 'dotenv'

dotenv.config()
const adapter = new PrismaPg({
    connectionString : process.env.DATABASE_URL
})

export const prismaClient = new PrismaClient({adapter})

const app:Express = express()

app.use(express.json())

app.use("/api", router)

app.listen(3000, () => console.log("Server running at port 3000"))