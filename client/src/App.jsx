
import React, { useEffect, useState } from 'react'
import Login from './components/Auth/Login'
import EmployeeDashboard from './components/Dashboard/EmployeeDashboard'
import AdminDashboard from './components/Dashboard/AdminDashboard'

// Backend API URL
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

const App = () => {
  const [user, setUser] = useState(null)
  const [loggedInUserData, setLoggedInUserData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loggedInUser = localStorage.getItem('loggedInUser')

    if (loggedInUser) {
      try {
        const userData = JSON.parse(loggedInUser)

        if (
          userData.token &&
          ['admin', 'employee'].includes(userData.role) &&
          userData.data
        ) {
          setUser(userData.role)
          setLoggedInUserData(userData.data)
        } else {
          localStorage.removeItem('loggedInUser')
        }
      } catch (error) {
        console.log('Login data error:', error)
        localStorage.removeItem('loggedInUser')
      }
    }

    setLoading(false)
  }, [])

  const handleLogin = async (email, password) => {
    try {
      let response = await fetch(
        `${API_URL}/api/admin/login`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ email, password })
        }
      )

      let result = await response.json()

      if (response.ok && result.success) {
        const loginData = {
          role: 'admin',
          data: result.admin,
          token: result.token
        }

        localStorage.setItem(
          'loggedInUser',
          JSON.stringify(loginData)
        )

        setUser('admin')
        setLoggedInUserData(result.admin)
        return
      }

      response = await fetch(
        `${API_URL}/api/employee/login`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ email, password })
        }
      )

      result = await response.json()

      if (response.ok && result.success) {
        const loginData = {
          role: 'employee',
          data: result.employee,
          token: result.token
        }

        localStorage.setItem(
          'loggedInUser',
          JSON.stringify(loginData)
        )

        setUser('employee')
        setLoggedInUserData(result.employee)
      } else {
        alert(result.message || 'Invalid Email or Password')
      }

    } catch (error) {
      console.log('Login Error:', error)
      alert('Server connection failed')
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('loggedInUser')
    setUser(null)
    setLoggedInUserData(null)
  }

  if (loading) {
    return <div className="text-center mt-20">Loading...</div>
  }

  return (
    <>
      {!user && <Login handleLogin={handleLogin} />}

      {user === 'admin' && (
        <AdminDashboard changeUser={handleLogout} />
      )}

      {user === 'employee' && (
        <EmployeeDashboard
          changeUser={handleLogout}
          data={loggedInUserData}
        />
      )}
    </>
  )
}

export default App
