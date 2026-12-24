
import Employee from '../models/employee.model.js'
import bcrypt from 'bcryptjs'
import generateToken from '../utils/generateToken.js'

// Employee Register
export const registerEmployee = async (req, res) => {
  try {
    const { name, email, password, department, salary, position } = req.body

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Name, email and password are required',
      })
    }

    const normalizedEmail = email.trim().toLowerCase()

    const existingEmployee = await Employee.findOne({
      email: normalizedEmail,
    })

    if (existingEmployee) {
      return res.status(409).json({
        success: false,
        message: 'Employee already exists',
      })
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    const employee = await Employee.create({
      name,
      email: normalizedEmail,
      password: hashedPassword,
      department,
      salary,
      position,
    })

    return res.status(201).json({
      success: true,
      message: 'Employee registered successfully',
      employee: {
        id: employee._id,
        name: employee.name,
        email: employee.email,
        position: employee.position,
        department: employee.department,
        salary: employee.salary,
      },
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

// Employee Login
export const loginEmployee = async (req, res) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email and password are required',
      })
    }

    const normalizedEmail = email.trim().toLowerCase()

    const employee = await Employee.findOne({
      email: normalizedEmail,
    })

    if (!employee) {
      return res.status(404).json({
        success: false,
        message: 'Employee not found',
      })
    }

    const isMatch = await bcrypt.compare(
      password,
      employee.password
    )

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password',
      })
    }

    // Check Employee Status
    if (employee.status === 'inactive') {
      return res.status(403).json({
        success: false,
        message: 'Your account is inactive. Please contact admin.',
      })
    }

    const token = generateToken(employee._id)

    return res.status(200).json({
      success: true,
      message: 'Employee login successful',
      token,
      employee: {
        id: employee._id,
        name: employee.name,
        email: employee.email,
        position: employee.position,
        department: employee.department,
      },
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

// Get Employee Profile
export const getEmployeeProfile = async (req, res) => {
  try {
    return res.status(200).json({
      success: true,
      message: 'Employee profile fetched successfully',
      employee: req.employee,
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

// Update Employee
export const updateEmployee = async (req, res) => {
  try {
    const { id } = req.params
    const { name, department, salary, position } = req.body

    const employee = await Employee.findByIdAndUpdate(
      id,
      {
        name,
        department,
        salary,
        position,
      },
      {
        new: true,
        runValidators: true,
      }
    ).select('-password')

    if (!employee) {
      return res.status(404).json({
        success: false,
        message: 'Employee not found',
      })
    }

    return res.status(200).json({
      success: true,
      message: 'Employee updated successfully',
      employee,
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

// Delete Employee
export const deleteEmployee = async (req, res) => {
  try {
    const { id } = req.params

    const employee = await Employee.findByIdAndDelete(id)

    if (!employee) {
      return res.status(404).json({
        success: false,
        message: 'Employee not found',
      })
    }

    return res.status(200).json({
      success: true,
      message: 'Employee deleted successfully',
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

// Employee Update Own Profile
export const updateEmployeeProfile = async (req, res) => {
  try {
    const { name, department, position } = req.body

    const employee = await Employee.findByIdAndUpdate(
      req.employee._id,
      {
        name,
        department,
        position,
      },
      {
        new: true,
        runValidators: true,
      }
    ).select('-password')

    if (!employee) {
      return res.status(404).json({
        success: false,
        message: 'Employee not found',
      })
    }

    return res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      employee,
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

// Admin Update Employee Status
export const updateEmployeeStatus = async (req, res) => {
  try {
    const { id } = req.params
    const { status } = req.body

    if (!['active', 'inactive'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Status must be active or inactive',
      })
    }

    const employee = await Employee.findByIdAndUpdate(
      id,
      { status },
      {
        new: true,
        runValidators: true,
      }
    ).select('-password')

    if (!employee) {
      return res.status(404).json({
        success: false,
        message: 'Employee not found',
      })
    }

    return res.status(200).json({
      success: true,
      message: 'Employee status updated successfully',
      employee,
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}
