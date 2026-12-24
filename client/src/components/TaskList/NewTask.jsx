
import React, { useState } from 'react'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

const NewTask = ({ data, token, onTaskAccepted }) => {
  const [loading, setLoading] = useState(false)

  const handleAcceptTask = async () => {
    try {
      setLoading(true)

      const response = await fetch(
        `${API_URL}/api/tasks/${data._id}/accept`,
        {
          method: 'PATCH',
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      const result = await response.json()

      if (!response.ok) {
        alert(result.message || 'Task accept nahi hua')
        return
      }

      alert('Task accepted successfully!')

      if (onTaskAccepted) {
        onTaskAccepted()
      }
    } catch (error) {
      console.log('Accept Task Error:', error)
      alert('Server connection failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className='flex-shrink-0 h-full w-[300px] p-5 bg-green-400 rounded-xl'>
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

      <div className='mt-6'>
        <button
          onClick={handleAcceptTask}
          disabled={loading}
          className='bg-blue-500 hover:bg-blue-600 disabled:opacity-50 rounded font-medium py-1 px-2 text-xs'
        >
          {loading ? 'Accepting...' : 'Accept Task'}
        </button>
      </div>
    </div>
  )
}

export default NewTask
