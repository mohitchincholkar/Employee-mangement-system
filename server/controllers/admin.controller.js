
import Admin from '../models/admin.model.js'
import Employee from '../models/employee.model.js'
import Task from '../models/task.model.js'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'

// Admin Registration
export const registerAdmin = async (req, res) => {
  try {
    const { name, email, password } = req.body

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required'
      })
    }

    const normalizedEmail = email.trim().toLowerCase()

    const existingAdmin = await Admin.findOne({
      email: normalizedEmail
    })

    if (existingAdmin) {
      return res.status(409).json({
        success: false,
        message: 'Email already registered'
      })
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    const admin = await Admin.create({
      name: name.trim(),
      email: normalizedEmail,
      password: hashedPassword,
      role: 'admin'
    })

    return res.status(201).json({
      success: true,
      message: 'Admin registered successfully',
      admin: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role
      }
    })

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    })
  }
}

// Admin Login
export const loginAdmin = async (req, res) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email and password are required'
      })
    }

    const normalizedEmail = email.trim().toLowerCase()

    const admin = await Admin.findOne({
      email: normalizedEmail
    })

    console.log('Admin found:', !!admin)

    if (!admin) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      })
    }

    const isPasswordCorrect = await bcrypt.compare(
      password,
      admin.password
    )

    console.log('Password matched:', isPasswordCorrect)

    if (!isPasswordCorrect) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      })
    }

    const token = jwt.sign(
      {
        id: admin._id,
        role: admin.role
      },
      process.env.JWT_SECRET,
      {
        expiresIn: '1d'
      }
    )

    return res.status(200).json({
      success: true,
      message: 'Admin login successful',
      token,
      admin: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role
      }
    })

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    })
  }
}

// Get All Employees with Task Counts
export const getAllEmployees = async (req, res) => {
  try {
    const employees = await Employee.find().select('-password')

    const taskCounts = await Task.aggregate([
      {
        $group: {
          _id: {
            employee: '$assignedTo',
            status: '$status'
          },
          count: {
            $sum: 1
          }
        }
      }
    ])

    const employeesWithTasks = employees.map((employee) => {
      const counts = {
        newTask: 0,
        active: 0,
        completed: 0,
        failed: 0
      }

      taskCounts.forEach((task) => {
        if (
          task._id.employee.toString() === employee._id.toString()
        ) {
          counts[task._id.status] += task.count
        }
      })

      return {
        ...employee.toObject(),
        taskCounts: counts
      }
    })

    return res.status(200).json({
      success: true,
      message: 'Employees fetched successfully',
      totalEmployees: employeesWithTasks.length,
      employees: employeesWithTasks
    })

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    })
  }
}
