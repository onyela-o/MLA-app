import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import config from '../config'
import { Alert } from '@mui/material'

const ResetPassword = () => {
  const [username, setUsername] = useState(null)
  const [newPassword, setNewPassword] = useState(null)
  const [successMessage, setSuccessMessage] = useState(null)
  const [errorMessage, setErrorMessage] = useState(null)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      // Send a request to the backend to reset password
      const {
        data: { resetToken },
      } = await axios.post(`${config.apiUrl}/auth/request-password-reset`, {
        username,
      })
      const body = { resetToken, newPassword }
      const response = await axios.post(
        `${config.apiUrl}/auth/reset-password`,
        body
      )

      setSuccessMessage(response.data.message)

      // Show success message for 2 seconds, then redirect to login page
      setTimeout(() => {
        navigate('/login')
      }, 2000)
    } catch (error) {
      console.error('Error resetting password:', error)
      setErrorMessage('Failed to reset password - ' + error.response.data.message)
    }
  }

  return (
    <div className='reset-password-container'>
      <h2>Reset Password</h2>
      {successMessage && <Alert severity='success'>{successMessage}</Alert>}
      {errorMessage && <Alert severity='error'>{errorMessage}</Alert>}
      <form onSubmit={handleSubmit}>
        <div className='form-group'>
          <label htmlFor='username' hidden>
            Username
          </label>
          <input
            className='form-control'
            id='username'
            autoComplete='username'
            placeholder='Enter username'
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>
        <div className='form-group' style={{ marginTop: '1rem' }}>
          <label htmlFor='new-password' hidden>
            New Password
          </label>
          <input
            className='form-control'
            id='new-password'
            placeholder='Enter new password'
            type='password'
            autoComplete='new-password'
            onChange={(e) => setNewPassword(e.target.value)}
          />
        </div>
        <div style={{ marginTop: '1.5rem' }}>
          <button type='submit' className='btn btn-primary'>
            Reset my password
          </button>
        </div>
      </form>
      <p className='mt-3'>
        Remembered your password? <Link to='/login'>Login here</Link>
      </p>
    </div>
  )
}

export default ResetPassword
