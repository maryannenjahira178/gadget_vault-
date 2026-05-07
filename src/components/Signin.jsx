import axios from 'axios'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Signin = () => {

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const [loading, setLoading] = useState("")
  const [error, setError] = useState("")

  const navigate = useNavigate()

  const submit = async (e) => {
    e.preventDefault()

    setLoading("Please wait as we sign you in...")
    setError("")

    try {
      const data = new FormData()
      data.append("email", email)
      data.append("password", password)

      const response = await axios.post(
        "https://maryanne.alwaysdata.net/api/signin",
        data
      )

      setLoading("")

      // SUCCESS LOGIN
      if (response.data.user) {

        localStorage.setItem(
          "user",
          JSON.stringify(response.data.user)
        )

        // optional small delay for UX
        setTimeout(() => {
          navigate("/")
        }, 800)

      } else {
        setError(response.data.message || "Login failed")
      }

    } catch (error) {
      setLoading("")
      setError(error.message)
    }
  }

  return (
    <div className='row mt-3 justify-content-center'>

      <div className='card shadow col-md-6 p-3 text-center'>

        <h2 className='h2'>Sign In</h2>

        <h5 className='text-info'>{loading}</h5>
        <h5 className='text-danger'>{error}</h5>

        <form onSubmit={submit}>

          {/* EMAIL */}
          <input
            type="email"
            className='form-control'
            placeholder='Enter email'
            value={email}
            required
            onChange={(e) => setEmail(e.target.value)}
          />
          <br />

          {/* PASSWORD */}
          <input
            type="password"
            className='form-control'
            placeholder='Enter password'
            value={password}
            required
            onChange={(e) => setPassword(e.target.value)}
          />
          <br />

          <button type='submit' className='btn btn-dark w-100'>
            Sign In
          </button>

        </form>

        <p className='text-light mt-3'>
          Don't have an Account?
          <Link to='/signup' className='ms-2'>
            Sign Up
          </Link>
        </p>

      </div>

    </div>
  )
}

export default Signin