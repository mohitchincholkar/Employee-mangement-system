
import jwt from 'jsonwebtoken'
import Employee from '../models/employee.model.js'

const employeeAuth = async (req, res, next) => {
  try {
    // 1. Get token from request headers
    const authHeader = req.headers.authorization

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        success: false,
        message: 'Access denied. Token required.',
      })
    }

    const token = authHeader.split(' ')[1]

    // 2. Verify JWT token
    const decoded = jwt.verify(token, process.env.JWT_SECRET)

    // 3. Find employee
    const employee = await Employee.findById(decoded.id).select(
      '-password'
    )
    console.log('Decoded ID:', decoded.id)
    console.log('Found Employee:', employee)

    if (!employee) {
      return res.status(404).json({
        success: false,
        message: 'Employee not found',
      })
    }

    // 4. Attach employee to request
    req.employee = employee

    // 5. Allow next middleware or route
    next()
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: 'Invalid or expired token',
    })
  }
}

export default employeeAuth
