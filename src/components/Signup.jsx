import axios from 'axios'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Signup = () => {

  const navigate = useNavigate()

  // FORM STATES
  const [username, setUsername] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [password, setPassword] = useState("")

  // STATUS STATES
  const [passwordError, setPasswordError] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState("")
  const [success, setSuccess] = useState("")

  // PASSWORD VALIDATION
  const validatePassword = (value) => {
    setPassword(value)

    const strongPassword =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/

    if (!strongPassword.test(value)) {
      setPasswordError(
        "Use uppercase, lowercase, number, symbol and 8+ characters"
      )
    } else {
      setPasswordError("")
    }
  }

  // SUBMIT
  const submit = async (e) => {
    e.preventDefault()

    setError("")
    setSuccess("")
    setLoading("Wait as you get registered...")

    // block weak passwords
    if (passwordError || password === "") {
      setLoading("")
      setError("Please enter a strong password")
      return
    }

    try {
      const data = new FormData()
      data.append("username", username)
      data.append("email", email)
      data.append("phone", phone)
      data.append("password", password)

      const response = await axios.post(
        "https://maryanne.alwaysdata.net/api/signup",
        data
      )

      setLoading("")
      setSuccess(response.data.message)

      // clear form
      setUsername("")
      setEmail("")
      setPhone("")
      setPassword("")

      // redirect to home
      setTimeout(() => {
        navigate("/")
      }, 1200)

    } catch (error) {
      setLoading("")
      setSuccess("")
      setError(error.message)
    }
  }

  return (
    <div className='row mt-4 justify-content-center'>

      <div className="card shadow col-md-6 p-4 text-center">

        <h2 className='h2 mb-4'>Sign Up</h2>

        <h5 className='text-danger'>{error}</h5>
        <h5 className='text-info'>{loading}</h5>
        <h5 className='text-success'>{success}</h5>

        <form onSubmit={submit}>

          {/* USERNAME */}
          <input
            type="text"
            placeholder='Enter Username'
            required
            className='form-control'
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <br />

          {/* EMAIL */}
          <input
            type="email"
            placeholder='Enter Email'
            required
            className='form-control'
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <br />

          {/* PASSWORD */}
          <input
            type="password"
            placeholder='Enter Strong Password'
            required
            className='form-control'
            value={password}
            onChange={(e) => validatePassword(e.target.value)}
          />

          <p className='text-danger mt-2'>
            {passwordError}
          </p>

          {/* PHONE */}
          <input
            type="tel"
            placeholder='Enter Phone'
            required
            className='form-control'
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />

          <br />

          <button
            type='submit'
            className='btn btn-dark w-100'
          >
            Sign Up
          </button>

        </form>

        <p className='text-light mt-3'>
          Already have an account?

          <Link to="/signin" className='ms-2'>
            Sign In
          </Link>
        </p>

      </div>

    </div>
  )
}

export default Signup