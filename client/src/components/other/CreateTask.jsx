
import React, { useEffect, useState } from 'react'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

const CreateTask = ({ token }) => {
  const [employees, setEmployees] = useState([])

  const [taskTitle, setTaskTitle] = useState('')
  const [taskDescription, setTaskDescription] = useState('')
  const [taskDate, setTaskDate] = useState('')
  const [assignedTo, setAssignedTo] = useState('')
  const [category, setCategory] = useState('')

  const [loading, setLoading] = useState(false)
  const [fetchingEmployees, setFetchingEmployees] = useState(false)

  // Fetch Employees
  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        setFetchingEmployees(true)

        const response = await fetch(
          `${API_URL}/api/admin/employees`,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        )

        const result = await response.json()

        if (!response.ok) {
          throw new Error(result.message || 'Failed to fetch employees')
        }

        setEmployees(result.employees || result.data || [])

      } catch (error) {
        console.log('Employee Fetch Error:', error)
        alert(error.message)
      } finally {
        setFetchingEmployees(false)
      }
    }

    if (token) {
      fetchEmployees()
    }
  }, [token])

  // Create Task
  const submitHandler = async (e) => {
    e.preventDefault()

    if (!assignedTo) {
      alert('Please select an employee')
      return
    }

    try {
      setLoading(true)

      const response = await fetch(
        `${API_URL}/api/tasks/create`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            taskTitle,
            taskDescription,
            taskDate,
            category,
            assignedTo
          })
        }
      )

      const result = await response.json()

      if (!response.ok || result.success === false) {
        throw new Error(result.message || 'Task creation failed')
      }

      alert('Task Created Successfully!')

      setTaskTitle('')
      setTaskDescription('')
      setTaskDate('')
      setAssignedTo('')
      setCategory('')

    } catch (error) {
      console.log('Create Task Error:', error)
      alert(error.message)

    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="p-5 bg-[#1c1c1c] mt-5 rounded">
      <form
        onSubmit={submitHandler}
        className="flex flex-wrap w-full items-start justify-between"
      >
        <div className="w-full md:w-1/2">
          <div>
            <h3 className="text-sm text-gray-300 mb-1">
              Task Title
            </h3>

            <input
              required
              value={taskTitle}
              onChange={(e) => setTaskTitle(e.target.value)}
              className="text-sm py-2 px-3 w-4/5 rounded outline-none bg-transparent border border-gray-400 mb-4 text-white"
              type="text"
              placeholder="Make a UI design"
            />
          </div>

          <div>
            <h3 className="text-sm text-gray-300 mb-1">
              Date
            </h3>

            <input
              required
              value={taskDate}
              onChange={(e) => setTaskDate(e.target.value)}
              className="text-sm py-2 px-3 w-4/5 rounded outline-none bg-transparent border border-gray-400 mb-4 text-white"
              type="date"
            />
          </div>

          <div>
            <h3 className="text-sm text-gray-300 mb-1">
              Assign To
            </h3>

            <select
              required
              value={assignedTo}
              onChange={(e) => setAssignedTo(e.target.value)}
              disabled={fetchingEmployees}
              className="text-sm py-2 px-3 w-4/5 rounded outline-none bg-[#1c1c1c] border border-gray-400 mb-4 text-white"
            >
              <option value="">
                {fetchingEmployees
                  ? 'Loading Employees...'
                  : 'Select Employee'}
              </option>

              {employees.map((employee) => (
                <option
                  key={employee._id}
                  value={employee._id}
                >
                  {employee.name} ({employee.email})
                </option>
              ))}
            </select>
          </div>

          <div>
            <h3 className="text-sm text-gray-300 mb-1">
              Category
            </h3>

            <input
              required
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="text-sm py-2 px-3 w-4/5 rounded outline-none bg-transparent border border-gray-400 mb-4 text-white"
              type="text"
              placeholder="Design, Development, etc."
            />
          </div>
        </div>

        <div className="w-full md:w-2/5 flex flex-col items-start">
          <h3 className="text-sm text-gray-300 mb-1">
            Description
          </h3>

          <textarea
            required
            value={taskDescription}
            onChange={(e) => setTaskDescription(e.target.value)}
            className="w-full h-44 text-sm py-2 px-4 rounded outline-none bg-transparent border border-gray-400 text-white"
            placeholder="Enter task description..."
          />

          <button
            disabled={loading || !token}
            className="bg-emerald-500 py-3 hover:bg-emerald-600 disabled:opacity-50 px-5 rounded text-sm mt-4 w-full text-white"
          >
            {loading ? 'Creating Task...' : 'Create Task'}
          </button>
        </div>
      </form>
    </div>
  )
}

export default CreateTask
