
import React from 'react'
import Header from '../other/Header'
import CreateTask from '../other/CreateTask'
import AllTask from '../other/AllTask'

const AdminDashboard = ({ changeUser }) => {

  const loggedInUser = JSON.parse(
    localStorage.getItem('loggedInUser')
  )

  const token = loggedInUser?.token

  return (
    <div className="h-screen w-full p-7 bg-gray-900 overflow-auto">

      <Header changeUser={changeUser} />

      <CreateTask token={token} />

      <AllTask token={token} />

    </div>
  )
}

export default AdminDashboard
