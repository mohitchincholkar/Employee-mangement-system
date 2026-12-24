
import mongoose from 'mongoose'

const employeeSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true
    },

    password: {
      type: String,
      required: true
    },

    position: {
      type: String,
      required: true
    },

    department: {
      type: String,
      required: true
    },

    salary: {
      type: Number,
      required: true
    },

    role: {
      type: String,
      default: 'employee'
    },

    status: {
      type: String,
      enum: ['active', 'inactive'],
      default: 'active'
    }
  },
  { timestamps: true }
)

const Employee = mongoose.model('Employee', employeeSchema)

export default Employee
