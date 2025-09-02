import { Link } from 'react-router-dom'
import { User, Clock, CheckCircle } from 'lucide-react'

const Home = () => {
    return (
        <div className="space-y-8">
            {/* Welcome Section */}
            <div className="bg-white rounded-lg shadow-sm p-6">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome to ETS</h1>
                <p className="text-gray-600">Employee Tracking System - Manage your profile and attendance</p>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Profile Card */}
                <Link
                    to="/profile"
                    className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow border border-gray-200 hover:border-blue-300"
                >
                    <div className="flex items-center">
                        <div className="flex-shrink-0">
                            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                                <User className="w-6 h-6 text-blue-600" />
                            </div>
                        </div>
                        <div className="ml-4">
                            <h3 className="text-lg font-semibold text-gray-900">My Profile</h3>
                            <p className="text-gray-600">View and update your personal information</p>
                        </div>
                    </div>
                </Link>

                {/* Attendance Card */}
                <Link
                    to="/attendance"
                    className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow border border-gray-200 hover:border-green-300"
                >
                    <div className="flex items-center">
                        <div className="flex-shrink-0">
                            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                                <Clock className="w-6 h-6 text-green-600" />
                            </div>
                        </div>
                        <div className="ml-4">
                            <h3 className="text-lg font-semibold text-gray-900">Check In</h3>
                            <p className="text-gray-600">Mark your daily attendance with location verification</p>
                        </div>
                    </div>
                </Link>
            </div>

            {/* Features */}
            <div className="bg-white rounded-lg shadow-sm p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Features</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-green-500 mt-1 mr-3 flex-shrink-0" />
                        <div>
                            <h3 className="font-medium text-gray-900">Profile Management</h3>
                            <p className="text-sm text-gray-600">Update personal information with validation</p>
                        </div>
                    </div>
                    <div className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-green-500 mt-1 mr-3 flex-shrink-0" />
                        <div>
                            <h3 className="font-medium text-gray-900">GPS Check-In</h3>
                            <p className="text-sm text-gray-600">Location-based attendance with geo-fencing</p>
                        </div>
                    </div>
                    <div className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-green-500 mt-1 mr-3 flex-shrink-0" />
                        <div>
                            <h3 className="font-medium text-gray-900">Real-time Validation</h3>
                            <p className="text-sm text-gray-600">Instant feedback and error handling</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Home
