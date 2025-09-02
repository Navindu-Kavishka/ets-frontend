import { useState, useEffect } from 'react'
import { Save, User, Mail, Phone, MapPin, Camera, AlertCircle, CheckCircle } from 'lucide-react'
import { employeeAPI, handleApiError } from '../services/api'

const Profile = () => {
    const [profile, setProfile] = useState(null)
    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)
    const [message, setMessage] = useState({ type: '', text: '' })
    const [formData, setFormData] = useState({
        personalPhone: '',
        personalEmail: '',
        emergencyContactName: '',
        emergencyContactNumber: '',
        permanentAddress: '',
        currentAddress: '',
        profilePicture: ''
    })

    const [errors, setErrors] = useState({})

    // Load profile data
    useEffect(() => {
        loadProfile()
    }, [])

    const loadProfile = async () => {
        try {
            setLoading(true)
            const response = await employeeAPI.getProfile(1) // Using employee ID 1
            setProfile(response.data)
            setFormData({
                personalPhone: response.data.personalPhone || '',
                personalEmail: response.data.personalEmail || '',
                emergencyContactName: response.data.emergencyContactName || '',
                emergencyContactNumber: response.data.emergencyContactNumber || '',
                permanentAddress: response.data.permanentAddress || '',
                currentAddress: response.data.currentAddress || '',
                profilePicture: response.data.profilePicture || ''
            })
        } catch (error) {
            setMessage({ type: 'error', text: handleApiError(error) })
        } finally {
            setLoading(false)
        }
    }

    // Validation functions
    const validateEmail = (email) => {
        const emailRegex = /^[A-Za-z0-9+_.-]+@(.+)$/
        return emailRegex.test(email)
    }

    const validatePhone = (phone) => {
        const phoneRegex = /^[+]?[0-9]{10,15}$/
        return phoneRegex.test(phone)
    }

    const validateForm = () => {
        const newErrors = {}

        if (formData.personalEmail && !validateEmail(formData.personalEmail)) {
            newErrors.personalEmail = 'Invalid email format'
        }

        if (formData.personalPhone && !validatePhone(formData.personalPhone)) {
            newErrors.personalPhone = 'Invalid phone format (10-15 digits)'
        }

        if (formData.emergencyContactNumber && !validatePhone(formData.emergencyContactNumber)) {
            newErrors.emergencyContactNumber = 'Invalid phone format (10-15 digits)'
        }

        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const handleInputChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))

        // Clear error when user starts typing
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }))
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        if (!validateForm()) {
            setMessage({ type: 'error', text: 'Please fix the validation errors' })
            return
        }

        try {
            setSaving(true)
            setMessage({ type: '', text: '' })

            const response = await employeeAPI.updateProfile(1, formData)
            setProfile(response.data)
            setMessage({ type: 'success', text: 'Profile updated successfully!' })
        } catch (error) {
            setMessage({ type: 'error', text: handleApiError(error) })
        } finally {
            setSaving(false)
        }
    }

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
        )
    }

    if (!profile) {
        return (
            <div className="text-center py-12">
                <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
                <p className="text-gray-600">Failed to load profile data</p>
            </div>
        )
    }

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            {/* Header */}
            <div className="bg-white rounded-lg shadow-sm p-6">
                <h1 className="text-2xl font-bold text-gray-900 mb-2">My Profile</h1>
                <p className="text-gray-600">View and update your personal information</p>
            </div>

            {/* Message */}
            {message.text && (
                <div className={`p-4 rounded-lg flex items-center ${message.type === 'success'
                    ? 'bg-green-50 text-green-800 border border-green-200'
                    : 'bg-red-50 text-red-800 border border-red-200'
                    }`}>
                    {message.type === 'success' ? (
                        <CheckCircle className="w-5 h-5 mr-2" />
                    ) : (
                        <AlertCircle className="w-5 h-5 mr-2" />
                    )}
                    {message.text}
                </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Profile Picture & Basic Info */}
                <div className="lg:col-span-1">
                    <div className="bg-white rounded-lg shadow-sm p-6">
                        <div className="text-center">
                            <div className="w-32 h-32 bg-gray-200 rounded-full mx-auto mb-4 flex items-center justify-center">
                                {profile.profilePicture ? (
                                    <img
                                        src={profile.profilePicture}
                                        alt="Profile"
                                        className="w-32 h-32 rounded-full object-cover"
                                    />
                                ) : (
                                    <User className="w-16 h-16 text-gray-400" />
                                )}
                            </div>
                            <h2 className="text-xl font-semibold text-gray-900">{profile.fullName}</h2>
                            <p className="text-gray-600">{profile.designation}</p>
                            <p className="text-sm text-gray-500">{profile.department}</p>
                        </div>
                    </div>
                </div>

                {/* Editable Form */}
                <div className="lg:col-span-2">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="bg-white rounded-lg shadow-sm p-6">
                            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                                <User className="w-5 h-5 mr-2" />
                                Personal Information
                            </h3>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Personal Phone *
                                    </label>
                                    <div className="relative">
                                        <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                                        <input
                                            type="tel"
                                            name="personalPhone"
                                            value={formData.personalPhone}
                                            onChange={handleInputChange}
                                            className={`w-full pl-10 pr-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${errors.personalPhone ? 'border-red-300' : 'border-gray-300'
                                                }`}
                                            placeholder="+1234567890"
                                        />
                                    </div>
                                    {errors.personalPhone && (
                                        <p className="text-red-500 text-sm mt-1">{errors.personalPhone}</p>
                                    )}
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Personal Email *
                                    </label>
                                    <div className="relative">
                                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                                        <input
                                            type="email"
                                            name="personalEmail"
                                            value={formData.personalEmail}
                                            onChange={handleInputChange}
                                            className={`w-full pl-10 pr-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${errors.personalEmail ? 'border-red-300' : 'border-gray-300'
                                                }`}
                                            placeholder="john@example.com"
                                        />
                                    </div>
                                    {errors.personalEmail && (
                                        <p className="text-red-500 text-sm mt-1">{errors.personalEmail}</p>
                                    )}
                                </div>
                            </div>
                        </div>

                        <div className="bg-white rounded-lg shadow-sm p-6">
                            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                                <User className="w-5 h-5 mr-2" />
                                Emergency Contact
                            </h3>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Contact Name
                                    </label>
                                    <input
                                        type="text"
                                        name="emergencyContactName"
                                        value={formData.emergencyContactName}
                                        onChange={handleInputChange}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                        placeholder="Emergency contact name"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Contact Number
                                    </label>
                                    <div className="relative">
                                        <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                                        <input
                                            type="tel"
                                            name="emergencyContactNumber"
                                            value={formData.emergencyContactNumber}
                                            onChange={handleInputChange}
                                            className={`w-full pl-10 pr-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${errors.emergencyContactNumber ? 'border-red-300' : 'border-gray-300'
                                                }`}
                                            placeholder="+1234567890"
                                        />
                                    </div>
                                    {errors.emergencyContactNumber && (
                                        <p className="text-red-500 text-sm mt-1">{errors.emergencyContactNumber}</p>
                                    )}
                                </div>
                            </div>
                        </div>

                        <div className="bg-white rounded-lg shadow-sm p-6">
                            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                                <MapPin className="w-5 h-5 mr-2" />
                                Addresses
                            </h3>

                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Permanent Address
                                    </label>
                                    <textarea
                                        name="permanentAddress"
                                        value={formData.permanentAddress}
                                        onChange={handleInputChange}
                                        rows={3}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                        placeholder="Your permanent address"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Current Address
                                    </label>
                                    <textarea
                                        name="currentAddress"
                                        value={formData.currentAddress}
                                        onChange={handleInputChange}
                                        rows={3}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                        placeholder="Your current address"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Official Information (Read-only) */}
                        <div className="bg-gray-50 rounded-lg p-6">
                            <h3 className="text-lg font-semibold text-gray-900 mb-4">Official Information</h3>
                            <p className="text-sm text-gray-600 mb-4">These fields are managed by your administrator</p>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Official Email
                                    </label>
                                    <input
                                        type="email"
                                        value={profile.officialEmail || ''}
                                        disabled
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-100 text-gray-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Official Phone
                                    </label>
                                    <input
                                        type="tel"
                                        value={profile.officialPhone || ''}
                                        disabled
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-100 text-gray-500"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Submit Button */}
                        <div className="flex justify-end">
                            <button
                                type="submit"
                                disabled={saving}
                                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
                            >
                                {saving ? (
                                    <>
                                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                                        Saving...
                                    </>
                                ) : (
                                    <>
                                        <Save className="w-4 h-4 mr-2" />
                                        Update Profile
                                    </>
                                )}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default Profile
