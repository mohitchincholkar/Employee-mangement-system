
import React from 'react'

const Header = ({ data, changeUser }) => {

  const loggedInUser = JSON.parse(
    localStorage.getItem('loggedInUser') || 'null'
  )

  const userName =
    data?.name ||
    data?.firstName ||
    loggedInUser?.data?.name ||
    'User'

  const logOutUser = () => {
    localStorage.removeItem('loggedInUser')
    changeUser()
  }

  return (
    <div className="flex items-end justify-between mb-8">

      <h1 className="text-2xl font-medium text-white">
        Hello <br />

        <span className="text-3xl font-semibold">
          {userName} 👋
        </span>
      </h1>

      <button
        onClick={logOutUser}
        className="bg-red-600 hover:bg-red-700 text-base font-medium text-white px-5 py-2 rounded-sm"
      >
        Log Out
      </button>

    </div>
  )
}

export default Header
