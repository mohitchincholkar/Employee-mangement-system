
import jwt from 'jsonwebtoken'
import Admin from '../models/admin.model.js'

const authMiddleware = async (req, res, next) => {
  try {
    // 1. Get token from request headers
    const authHeader = req.headers.authorization

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        success: false,
        message: 'Access denied. Token required.'
      })
    }

    // 2. Extract token
    const token = authHeader.split(' ')[1]

    // 3. Check JWT Secret
    if (!process.env.JWT_SECRET) {
      return res.status(500).json({
        success: false,
        message: 'JWT_SECRET is missing in environment variables'
      })
    }

    // 4. Verify JWT token
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    )

    // 5. Find admin in database
    const admin = await Admin.findById(decoded.id).select('-password')

    if (!admin) {
      return res.status(401).json({
        success: false,
        message: 'Admin not found'
      })
    }

    // 6. Check admin role
    if (decoded.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Access denied. Admin only.'
      })
    }

    // 7. Attach admin to request
    req.admin = admin

    // 8. Continue
    next()

  } catch (error) {
    console.log('JWT ERROR:', error.message)

    return res.status(401).json({
      success: false,
      message: 'Invalid or expired token'
    })
  }
}

export default authMiddleware
