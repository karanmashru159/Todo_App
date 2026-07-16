import type { Express, Response, Request } from "express";
import express from 'express'
import { Router } from "express";
import {prismaClient} from '../index.ts'
import addTodo from "../controllers/addTodo.ts";
import getTodos from "../controllers/getTodos.ts";
import deleteTodo from "../controllers/deleteTodo.ts";

const router:Router = Router()

router.get('/todos', getTodos)
router.post('/add-todo', addTodo)
router.delete('/todo/:id', deleteTodo)

export default router