
import express from 'express'

import {
  registerEmployee,
  loginEmployee,
  getEmployeeProfile,
  updateEmployee,
  deleteEmployee,
  updateEmployeeProfile,
} from '../controllers/employee.controller.js'

import employeeAuth from '../middleware/employeeAuth.middleware.js'

const router = express.Router()

// Employee Registration
router.post('/register', registerEmployee)

// Employee Login
router.post('/login', loginEmployee)

// Employee Profile
router.get('/profile', employeeAuth, getEmployeeProfile)

// Employee Update Own Profile
router.put('/profile', employeeAuth, updateEmployeeProfile)

// Admin/Employee ID based update (existing route)
router.put('/:id', employeeAuth, updateEmployee)

// Delete Employee
router.delete('/:id', employeeAuth, deleteEmployee)

export default router
