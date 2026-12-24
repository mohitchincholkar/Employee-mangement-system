
import React from 'react'
import Header from '../other/Header'
import TaskListNumbers from '../other/TaskListNumbers'
import TaskList from '../TaskList/TaskList'

const EmployeeDashboard = ({ changeUser, data }) => {

  const loggedInUser = JSON.parse(
    localStorage.getItem('loggedInUser') || 'null'
  )

  const token = loggedInUser?.token

  return (
    <div className="p-10 bg-[#1C1C1C] min-h-screen">

      <Header changeUser={changeUser} data={data}/>

      <TaskListNumbers token={token}/>

      <TaskList data={data} token={token}/>

    </div>
  )
}

export default EmployeeDashboard
