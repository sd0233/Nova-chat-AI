import express from 'express'
import { createMessage, getAllMessages } from '../controllers/message.controller.js'
const messageRouter = express.Router()

messageRouter.post('/create-message', createMessage)
messageRouter.get('/get-all-messages', getAllMessages)

export default messageRouter