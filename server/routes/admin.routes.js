
import express from 'express'
import authMiddleware from '../middleware/auth.middleware.js'

import { deleteEmployee, updateEmployeeStatus } from '../controllers/employee.controller.js'

import {
  registerAdmin,
  loginAdmin,
  getAllEmployees
} from '../controllers/admin.controller.js'

const router = express.Router()

// Admin Register
router.post('/register', registerAdmin)

// Admin Login
router.post('/login', loginAdmin)

// Protected Admin Profile
router.get('/profile', authMiddleware, (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Protected route accessed successfully',
    admin: req.admin
  })
})

// Get All Employees
router.get('/employees', authMiddleware, getAllEmployees)

// Delete Employee
router.delete('/employees/:id', authMiddleware, deleteEmployee)

// Update Employee Status
router.patch('/employees/:id/status', authMiddleware, updateEmployeeStatus)

export default router
