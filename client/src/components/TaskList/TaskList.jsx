
import React, { useEffect, useState, useCallback } from 'react'

import AcceptTask from './AcceptTask'
import NewTask from './NewTask'
import CompleteTask from './CompleteTask'
import FailedTask from './FailedTask'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

const TaskList = ({ data, token }) => {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Fetch employee tasks
  const fetchMyTasks = useCallback(async () => {
    try {
      setLoading(true)
      setError('')

      const response = await fetch(
        `${API_URL}/api/tasks/my-tasks`,
        {
          method: 'GET',
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.message || 'Failed to fetch tasks')
      }

      setTasks(result.tasks || [])

    } catch (error) {
      console.log('Task Fetch Error:', error)
      setError(error.message)

    } finally {
      setLoading(false)
    }
  }, [token])

  // Fetch tasks when component loads
  useEffect(() => {
    if (token) {
      fetchMyTasks()
    } else {
      setLoading(false)
      setError('Authentication token not found')
    }
  }, [token, fetchMyTasks])

  // Loading
  if (loading) {
    return (
      <p className="text-white mt-10">
        Loading Tasks...
      </p>
    )
  }

  // Error
  if (error) {
    return (
      <p className="text-red-400 mt-10">
        {error}
      </p>
    )
  }

  return (
    <div
      id="tasklist"
      className="h-[50%] overflow-x-auto flex items-center justify-start gap-5 flex-nowrap w-full py-1 mt-16"
    >
      {tasks.length > 0 ? (
        tasks.map((task) => {

          // New Task
          if (task.status === 'new') {
            return (
              <NewTask
                key={task._id}
                data={task}
                token={token}
                onTaskAccepted={fetchMyTasks}
              />
            )
          }

          // Active Task
          if (task.status === 'active') {
            return (
              <AcceptTask
                key={task._id}
                data={task}
                token={token}
                onStatusUpdated={fetchMyTasks}
              />
            )
          }

          // Completed Task
          if (task.status === 'completed') {
            return (
              <CompleteTask
                key={task._id}
                data={task}
              />
            )
          }

          // Failed Task
          if (task.status === 'failed') {
            return (
              <FailedTask
                key={task._id}
                data={task}
              />
            )
          }

          return null
        })
      ) : (
        <p className="text-gray-400">
          No tasks assigned yet.
        </p>
      )}
    </div>
  )
}

export default TaskList
