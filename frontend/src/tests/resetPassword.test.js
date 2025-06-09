import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import axios from 'axios'
import ResetPassword from '../components/resetPassword'
import React from 'react'

jest.mock('axios')
const mockNavigate = jest.fn()

jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useNavigate: jest.fn(() => mockNavigate),
}))

describe('ResetPassword Component', () => {
  
    beforeEach(() => {
      mockNavigate.mockClear()
    })

  afterEach(() => {
    jest.clearAllMocks()
  })

  test('renders ResetPassword component correctly', () => {
    render(
      <BrowserRouter>
        <ResetPassword />
      </BrowserRouter>
    )

    expect(screen.getByText(/Reset Password/i)).toBeInTheDocument()
    expect(screen.getByPlaceholderText(/Enter username/i)).toBeInTheDocument()
    expect(
      screen.getByPlaceholderText(/Enter new password/i)
    ).toBeInTheDocument()
    expect(screen.getByText(/Reset my password/i)).toBeInTheDocument()
    expect(screen.getByText(/Remembered your password\?/i)).toBeInTheDocument()
  })

  test('displays success message and navigates to login on successful password reset', async () => {
    axios.post.mockResolvedValueOnce({ data: { resetToken: 'mockToken' } })
    axios.post.mockResolvedValueOnce({
      data: { message: 'Password reset successfully' },
    })

    render(
      <BrowserRouter>
        <ResetPassword />
      </BrowserRouter>
    )

    fireEvent.change(screen.getByPlaceholderText(/Enter username/i), {
      target: { value: 'testuser' },
    })
    fireEvent.change(screen.getByPlaceholderText(/Enter new password/i), {
      target: { value: 'newpassword123' },
    })
    fireEvent.click(screen.getByText(/Reset my password/i))

    await waitFor(() => {
      expect(
        screen.getByText(/Password reset successfully/i)
      ).toBeInTheDocument()
    })

    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith('/login')
    })
  })

  test('displays error message on failed password reset', async () => {
    axios.post.mockRejectedValueOnce({
      response: { data: { message: 'Invalid username' } },
    })

    render(
      <BrowserRouter>
        <ResetPassword />
      </BrowserRouter>
    )

    fireEvent.change(screen.getByPlaceholderText(/Enter username/i), {
      target: { value: 'invaliduser' },
    })
    fireEvent.change(screen.getByPlaceholderText(/Enter new password/i), {
      target: { value: 'newpassword123' },
    })
    fireEvent.click(screen.getByText(/Reset my password/i))

    await waitFor(() => {
      expect(
        screen.getByText(/Failed to reset password - Invalid username/i)
      ).toBeInTheDocument()
    })
  })
})
