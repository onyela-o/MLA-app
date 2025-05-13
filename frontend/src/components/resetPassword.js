import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import config from '../config'
import { Alert } from '@mui/material'

const ResetPassword = () => {
  const [username, setUsername] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [successMessage, setSuccessMessage] = useState('')
  const [errorMessage, setErrorMessage] = useState('')

  const handleSubmit = async (e) => {
    console.log('Username:', username)
    console.log('New Password:', newPassword)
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
      console.log('Response:', response)

      console.log('Password reset successfully')
      setSuccessMessage('Password reset successfully')
      setErrorMessage('') // Clear any previous error message
    } catch (error) {
      console.error('Error resetting password:', error)
      setErrorMessage('Failed to reset password. Please try again.')
      setSuccessMessage('') // Clear any previous success message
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
            placeholder='Enter username'
            onChange={(e) => setUsername(e.target.value)}
          />
          <br></br>
          <label htmlFor='new-password' hidden>
            New Password
          </label>
          <input
            className='form-control'
            id='new-password'
            placeholder='Enter new password'
            onChange={(e) => setNewPassword(e.target.value)}
          />
        </div>
        <br></br>
        <button type='submit' className='btn btn-primary'>
          Reset my password
        </button>
      </form>
      <p className='mt-3'>
        Remembered your password? <Link to='/login'>Login here</Link>
      </p>
    </div>
  )
}

export default ResetPassword
