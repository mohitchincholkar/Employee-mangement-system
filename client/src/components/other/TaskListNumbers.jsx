
import React, { useEffect, useState } from 'react'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

const TaskListNumbers = ({ token }) => {
  const [counts, setCounts] = useState({
    newTask: 0,
    active: 0,
    completed: 0,
    failed: 0
  })

  useEffect(() => {
    const fetchTaskCounts = async () => {
      try {
        const response = await fetch(
          `${API_URL}/api/tasks/my-tasks`,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        )

        const result = await response.json()

        if (!response.ok) {
          throw new Error(result.message || 'Failed to fetch tasks')
        }

        const tasks = result.tasks || []

        setCounts({
          newTask: tasks.filter(task => task.status === 'new').length,
          active: tasks.filter(task => task.status === 'active').length,
          completed: tasks.filter(task => task.status === 'completed').length,
          failed: tasks.filter(task => task.status === 'failed').length
        })

      } catch (error) {
        console.log('Task Count Error:', error)
      }
    }

    if (token) {
      fetchTaskCounts()
    }
  }, [token])

  return (
    <div className='flex mt-10 justify-between gap-5 flex-wrap'>

      <div className='rounded-xl flex-1 min-w-[180px] py-6 px-9 bg-blue-400'>
        <h2 className='text-3xl font-bold'>{counts.newTask}</h2>
        <h3 className='text-xl mt-0.5 font-medium'>New Task</h3>
      </div>

      <div className='rounded-xl flex-1 min-w-[180px] py-6 px-9 bg-green-400'>
        <h2 className='text-3xl font-bold'>{counts.completed}</h2>
        <h3 className='text-xl mt-0.5 font-medium'>Completed Task</h3>
      </div>

      <div className='rounded-xl flex-1 min-w-[180px] py-6 px-9 bg-yellow-400'>
        <h2 className='text-3xl text-black font-bold'>{counts.active}</h2>
        <h3 className='text-xl mt-0.5 text-black font-medium'>Accepted Task</h3>
      </div>

      <div className='rounded-xl flex-1 min-w-[180px] py-6 px-9 bg-red-400'>
        <h2 className='text-3xl font-bold'>{counts.failed}</h2>
        <h3 className='text-xl mt-0.5 font-medium'>Failed Task</h3>
      </div>

    </div>
  )
}

export default TaskListNumbers
