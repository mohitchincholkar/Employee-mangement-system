import Task from '../models/task.model.js'
import Employee from '../models/employee.model.js'

// Admin creates and assigns a task
export const createTask = async (req, res) => {
  try {
    const {
      taskTitle,
      taskDescription,
      taskDate,
      category,
      assignedTo
    } = req.body

    if (!taskTitle || !taskDescription || !taskDate || !category || !assignedTo) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required'
      })
    }

    const employee = await Employee.findById(assignedTo)

    if (!employee) {
      return res.status(404).json({
        success: false,
        message: 'Employee not found'
      })
    }

    const task = await Task.create({
      taskTitle,
      taskDescription,
      taskDate,
      category,
      assignedTo
    })

    res.status(201).json({
      success: true,
      message: 'Task created successfully',
      task
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    })
  }
}

// Employee gets their own tasks
export const getMyTasks = async (req, res) => {
  try {
    const tasks = await Task.find({
      assignedTo: req.employee._id
    }).sort({ createdAt: -1 })

    res.status(200).json({
      success: true,
      totalTasks: tasks.length,
      tasks
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    })
  }
}

// Employee accepts their assigned task
export const acceptTask = async (req, res) => {
  try {
    const task = await Task.findOne({
      _id: req.params.id,
      assignedTo: req.employee._id
    })

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found'
      })
    }

    if (task.status !== 'new') {
      return res.status(400).json({
        success: false,
        message: 'Only new tasks can be accepted'
      })
    }

    task.status = 'active'
    await task.save()

    res.status(200).json({
      success: true,
      message: 'Task accepted successfully',
      task
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    })
  }
}

export const updateTaskStatus = async (req, res) => {
  try {
    const { status } = req.body

    if (!['completed', 'failed'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid task status'
      })
    }

    const task = await Task.findOne({
      _id: req.params.id,
      assignedTo: req.employee._id
    })

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found'
      })
    }

    if (task.status !== 'active') {
      return res.status(400).json({
        success: false,
        message: 'Only active tasks can be updated'
      })
    }

    task.status = status
    await task.save()

    res.status(200).json({
      success: true,
      message: `Task marked as ${status}`,
      task
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    })
  }
}
