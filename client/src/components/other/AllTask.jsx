
import React, { useEffect, useState } from 'react'

const AllTask = ({ token }) => {

  const [employees, setEmployees] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {

    const fetchEmployees = async () => {
      try {
        setLoading(true)
        setError('')

        const response = await fetch(
          'http://localhost:5000/api/admin/employees',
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

        setEmployees(
          result.employees || result.data || []
        )

      } catch (error) {
        console.log('Employees Error:', error)
        setError(error.message)
      } finally {
        setLoading(false)
      }
    }

    if (token) {
      fetchEmployees()
    }

  }, [token])


  const getTaskCounts = (employee) => {

    if (employee.taskCounts) {
      return employee.taskCounts
    }

    if (Array.isArray(employee.tasks)) {
      return {
        newTask: employee.tasks.filter(
          task => task.status === 'new' || task.newTask
        ).length,

        active: employee.tasks.filter(
          task => task.status === 'active' || task.active
        ).length,

        completed: employee.tasks.filter(
          task => task.status === 'completed' || task.completed
        ).length,

        failed: employee.tasks.filter(
          task => task.status === 'failed' || task.failed
        ).length
      }
    }

    return null
  }


  if (loading) {
    return (
      <div className="text-white p-5">
        Loading Employees...
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-red-400 p-5">
        {error}
      </div>
    )
  }


  return (
    <div className="bg-[#1c1c1c] p-5 rounded mt-5 overflow-x-auto">

      <h2 className="text-white text-xl font-semibold mb-4">
        Employee Task Overview
      </h2>

      <div className="min-w-[700px]">

        <div className="border-2 border-emerald-500 mb-2 py-3 px-4 flex justify-between rounded text-white">

          <h2 className="w-1/5 font-medium">Employee Name</h2>
          <h3 className="w-1/5 font-medium">New Task</h3>
          <h3 className="w-1/5 font-medium">Active Task</h3>
          <h3 className="w-1/5 font-medium">Completed</h3>
          <h3 className="w-1/5 font-medium">Failed</h3>

        </div>

        {employees.length > 0 ? (

          employees.map((employee) => {

            const counts = getTaskCounts(employee)

            return (
              <div
                key={employee._id}
                className="border border-gray-600 mb-2 py-3 px-4 flex justify-between rounded text-white"
              >

                <h3 className="w-1/5">
                  {employee.name}
                </h3>

                <h3 className="w-1/5">
                  {counts?.newTask ?? '—'}
                </h3>

                <h3 className="w-1/5">
                  {counts?.active ?? '—'}
                </h3>

                <h3 className="w-1/5">
                  {counts?.completed ?? '—'}
                </h3>

                <h3 className="w-1/5">
                  {counts?.failed ?? '—'}
                </h3>

              </div>
            )
          })

        ) : (

          <p className="text-gray-400 text-center py-5">
            No employees found.
          </p>

        )}

      </div>

    </div>
  )
}

export default AllTask
