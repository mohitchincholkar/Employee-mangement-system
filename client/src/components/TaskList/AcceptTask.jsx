
import React, { useState } from 'react'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

const AcceptTask = ({ data, token, onStatusUpdated }) => {
  const [loading, setLoading] = useState(false)

  const handleStatusUpdate = async (status) => {
    try {
      setLoading(true)

      const response = await fetch(
        `${API_URL}/api/tasks/${data._id}/status`,
        {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({ status })
        }
      )

      const result = await response.json()

      if (!response.ok) {
        alert(result.message || 'Task update failed')
        return
      }

      alert(result.message)

      if (onStatusUpdated) {
        onStatusUpdated()
      }
    } catch (error) {
      console.log('Task Status Error:', error)
      alert('Server connection failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className='flex-shrink-0 h-full w-[300px] p-5 bg-red-400 rounded-xl'>
      <div className='flex justify-between items-center'>
        <h3 className='bg-red-600 text-sm px-3 py-1 rounded'>
          {data.category}
        </h3>

        <h4 className='text-sm'>{data.taskDate}</h4>
      </div>

      <h2 className='mt-5 text-2xl font-semibold'>
        {data.taskTitle}
      </h2>

      <p className='text-sm mt-2'>
        {data.taskDescription}
      </p>

      <div className='flex justify-between mt-6'>
        <button
          disabled={loading}
          onClick={() => handleStatusUpdate('completed')}
          className='bg-green-500 disabled:opacity-50 rounded font-medium py-1 px-2 text-xs'
        >
          Mark as Completed
        </button>

        <button
          disabled={loading}
          onClick={() => handleStatusUpdate('failed')}
          className='bg-red-500 disabled:opacity-50 rounded font-medium py-1 px-2 text-xs'
        >
          Mark as Failed
        </button>
      </div>
    </div>
  )
}

export default AcceptTask
