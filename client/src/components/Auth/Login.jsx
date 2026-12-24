
import React, { useState } from 'react'

const Login = ({ handleLogin }) => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  const submitHandler = async (e) => {
    e.preventDefault()

    if (!email.trim() || !password.trim()) {
      alert('Please enter email and password')
      return
    }

    try {
      setLoading(true)

      await handleLogin(email.trim(), password)

      setEmail('')
      setPassword('')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex h-screen w-screen items-center justify-center bg-gray-900">
      <div className="border-2 rounded-xl border-emerald-600 p-10 md:p-20">

        <h1 className="text-white text-3xl font-bold text-center mb-8">
          EMS Login
        </h1>

        <form
          onSubmit={submitHandler}
          className="flex flex-col items-center justify-center"
        >

          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            disabled={loading}
            className="outline-none bg-transparent border-2 border-emerald-600 text-white font-medium text-lg py-2 px-6 rounded-full placeholder:text-gray-400"
            type="email"
            placeholder="Enter your email"
          />

          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            disabled={loading}
            className="outline-none bg-transparent border-2 border-emerald-600 text-white font-medium text-lg py-2 px-6 rounded-full mt-3 placeholder:text-gray-400"
            type="password"
            placeholder="Enter password"
          />

          <button
            disabled={loading}
            className="mt-7 text-white hover:bg-emerald-700 disabled:opacity-50 font-semibold bg-emerald-600 text-lg py-2 px-8 w-full rounded-full"
          >
            {loading ? 'Logging in...' : 'Log in'}
          </button>

        </form>
      </div>
    </div>
  )
}

export default Login
