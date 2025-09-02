import { useState, useEffect } from 'react'
import { Clock, MapPin, CheckCircle, AlertCircle, Loader, Navigation } from 'lucide-react'
import { attendanceAPI, handleApiError } from '../services/api'

const Attendance = () => {
    const [location, setLocation] = useState(null)
    const [locationError, setLocationError] = useState('')
    const [loading, setLoading] = useState(false)
    const [checkingIn, setCheckingIn] = useState(false)
    const [message, setMessage] = useState({ type: '', text: '' })
    const [checkInResult, setCheckInResult] = useState(null)

    // Get current location
    const getCurrentLocation = () => {
        if (!navigator.geolocation) {
            setLocationError('Geolocation is not supported by this browser')
            return
        }

        setLoading(true)
        setLocationError('')

        navigator.geolocation.getCurrentPosition(
            (position) => {
                setLocation({
                    latitude: position.coords.latitude,
                    longitude: position.coords.longitude,
                    accuracy: position.coords.accuracy
                })
                setLoading(false)
            },
            (error) => {
                let errorMessage = 'Unable to get your location'
                switch (error.code) {
                    case error.PERMISSION_DENIED:
                        errorMessage = 'Location access denied by user'
                        break
                    case error.POSITION_UNAVAILABLE:
                        errorMessage = 'Location information is unavailable'
                        break
                    case error.TIMEOUT:
                        errorMessage = 'Location request timed out'
                        break
                }
                setLocationError(errorMessage)
                setLoading(false)
            },
            {
                enableHighAccuracy: true,
                timeout: 10000,
                maximumAge: 60000
            }
        )
    }

    // Check-in function
    const handleCheckIn = async () => {
        if (!location) {
            setMessage({ type: 'error', text: 'Please get your location first' })
            return
        }

        try {
            setCheckingIn(true)
            setMessage({ type: '', text: '' })
            setCheckInResult(null)

            const checkInData = {
                employeeId: 1, // Using employee ID 1
                latitude: location.latitude,
                longitude: location.longitude,
                deviceId: `device_${Date.now()}`
            }

            const response = await attendanceAPI.checkIn(checkInData)

            if (response.data.success) {
                setCheckInResult(response.data)
                setMessage({ type: 'success', text: response.data.message })
            } else {
                setMessage({ type: 'error', text: response.data.message })
            }
        } catch (error) {
            setMessage({ type: 'error', text: handleApiError(error) })
        } finally {
            setCheckingIn(false)
        }
    }

    // Auto-get location on component mount
    useEffect(() => {
        getCurrentLocation()
    }, [])

    const formatTime = (timeString) => {
        if (!timeString) return ''
        return new Date(`2000-01-01T${timeString}`).toLocaleTimeString()
    }

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            {/* Header */}
            <div className="bg-white rounded-lg shadow-sm p-6">
                <h1 className="text-2xl font-bold text-gray-900 mb-2">Daily Check-In</h1>
                <p className="text-gray-600">Mark your attendance with location verification</p>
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

            {/* Check-in Result */}
            {checkInResult && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                    <div className="flex items-center mb-4">
                        <CheckCircle className="w-8 h-8 text-green-600 mr-3" />
                        <h3 className="text-lg font-semibold text-green-800">Check-In Successful!</h3>
                    </div>
                    <div className="space-y-2 text-green-700">
                        <p><strong>Time:</strong> {formatTime(checkInResult.checkInTime)}</p>
                        <p><strong>Location:</strong> {checkInResult.location}</p>
                        <p><strong>Status:</strong> {checkInResult.status}</p>
                    </div>
                </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Location Section */}
                <div className="bg-white rounded-lg shadow-sm p-6">
                    <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                        <MapPin className="w-5 h-5 mr-2" />
                        Current Location
                    </h2>

                    {loading && (
                        <div className="flex items-center justify-center py-8">
                            <Loader className="w-6 h-6 animate-spin text-blue-600 mr-2" />
                            <span className="text-gray-600">Getting your location...</span>
                        </div>
                    )}

                    {locationError && (
                        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
                            <div className="flex items-center">
                                <AlertCircle className="w-5 h-5 text-red-600 mr-2" />
                                <span className="text-red-800">{locationError}</span>
                            </div>
                        </div>
                    )}

                    {location && (
                        <div className="space-y-4">
                            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                                <div className="flex items-center mb-2">
                                    <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
                                    <span className="text-green-800 font-medium">Location Found</span>
                                </div>
                                <div className="text-sm text-green-700 space-y-1">
                                    <p><strong>Latitude:</strong> {location.latitude.toFixed(6)}</p>
                                    <p><strong>Longitude:</strong> {location.longitude.toFixed(6)}</p>
                                    <p><strong>Accuracy:</strong> ±{Math.round(location.accuracy)}m</p>
                                </div>
                            </div>

                            <button
                                onClick={getCurrentLocation}
                                disabled={loading}
                                className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                            >
                                <Navigation className="w-4 h-4 mr-2" />
                                Refresh Location
                            </button>
                        </div>
                    )}

                    {!location && !loading && !locationError && (
                        <button
                            onClick={getCurrentLocation}
                            className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 flex items-center justify-center"
                        >
                            <Navigation className="w-4 h-4 mr-2" />
                            Get My Location
                        </button>
                    )}
                </div>

                {/* Check-in Section */}
                <div className="bg-white rounded-lg shadow-sm p-6">
                    <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                        <Clock className="w-5 h-5 mr-2" />
                        Check-In
                    </h2>

                    <div className="space-y-4">
                        <div className="text-sm text-gray-600">
                            <p className="mb-2">To check in, you must:</p>
                            <ul className="list-disc list-inside space-y-1">
                                <li>Be within the office premises</li>
                                <li>Have location services enabled</li>
                                <li>Allow location access when prompted</li>
                            </ul>
                        </div>

                        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                            <div className="flex items-start">
                                <AlertCircle className="w-5 h-5 text-yellow-600 mr-2 mt-0.5" />
                                <div className="text-sm text-yellow-800">
                                    <p className="font-medium">Important:</p>
                                    <p>You can only check in once per day. Make sure you're at the office location before proceeding.</p>
                                </div>
                            </div>
                        </div>

                        <button
                            onClick={handleCheckIn}
                            disabled={!location || checkingIn}
                            className="w-full bg-green-600 text-white py-3 px-4 rounded-lg hover:bg-green-700 focus:ring-2 focus:ring-green-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center text-lg font-medium"
                        >
                            {checkingIn ? (
                                <>
                                    <Loader className="w-5 h-5 animate-spin mr-2" />
                                    Checking In...
                                </>
                            ) : (
                                <>
                                    <CheckCircle className="w-5 h-5 mr-2" />
                                    Check In Now
                                </>
                            )}
                        </button>

                        {!location && (
                            <p className="text-sm text-gray-500 text-center">
                                Please get your location first to enable check-in
                            </p>
                        )}
                    </div>
                </div>
            </div>

            {/* Office Location Info */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-blue-900 mb-2">Office Location</h3>
                <div className="text-sm text-blue-800 space-y-1">
                    <p><strong>Name:</strong> Main Office</p>
                    <p><strong>Coordinates:</strong> 6.910119°N, 79.854249°E (Colombo, Sri Lanka)</p>
                    <p><strong>Radius:</strong> 100 meters</p>
                    <p className="text-blue-600 mt-2">
                        You must be within 100 meters of the office center to check in successfully.
                    </p>
                </div>
            </div>
        </div>
    )
}

export default Attendance
