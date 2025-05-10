import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const ResetPassword = () => {
  const [username, setUsername] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Username:', username)
    // Send a request to the backend to reset password
  }

  return (
    <div className='reset-password-container'>
      <h2>Reset Password</h2>
      <form onSubmit={handleSubmit}>
        <div className='form-group'>
          <label htmlFor='username'>Username</label>
          <input
            className='form-control'
            id='username'
            placeholder='Enter username'
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>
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