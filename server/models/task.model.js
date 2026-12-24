
import mongoose from 'mongoose'

const taskSchema = new mongoose.Schema(
  {
    taskTitle: {
      type: String,
      required: true,
      trim: true
    },

    taskDescription: {
      type: String,
      required: true
    },

    taskDate: {
      type: Date,
      required: true
    },

    category: {
      type: String,
      required: true
    },

    assignedTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Employee',
      required: true
    },

    status: {
      type: String,
      enum: ['new', 'active', 'completed', 'failed'],
      default: 'new'
    }
  },
  { timestamps: true }
)

const Task = mongoose.model('Task', taskSchema)

export default Task
