import axios from 'axios'

const API_BASE_URL = 'http://localhost:8080/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Employee API
export const employeeAPI = {
  // Get employee profile
  getProfile: (employeeId) => api.get(`/employees/${employeeId}/profile`),
  
  // Update employee profile
  updateProfile: (employeeId, data) => api.put(`/employees/${employeeId}/profile`, data),
}

// Attendance API
export const attendanceAPI = {
  // Check-in
  checkIn: (data) => api.post('/attendance/check-in', data),
}

// Error handler
export const handleApiError = (error) => {
  if (error.response) {
    // Server responded with error status
    return error.response.data?.message || 'Server error occurred'
  } else if (error.request) {
    // Request was made but no response received
    return 'Network error - please check your connection'
  } else {
    // Something else happened
    return error.message || 'An unexpected error occurred'
  }
}

export default api
