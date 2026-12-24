
import express from 'express'

import {
  createTask,
  getMyTasks,
  acceptTask,
  updateTaskStatus
} from '../controllers/task.controller.js'

import authMiddleware from '../middleware/auth.middleware.js'
import employeeAuth from '../middleware/employeeAuth.middleware.js'

const router = express.Router()

router.post('/create', authMiddleware, createTask)

router.get('/my-tasks', employeeAuth, getMyTasks)

router.patch('/:id/accept', employeeAuth, acceptTask)

router.patch('/:id/status', employeeAuth, updateTaskStatus)

export default router
