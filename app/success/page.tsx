import React from 'react'
import Link from 'next/link'

const SuccessPage = () => {
    return (
        <main className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
            <div className="max-w-xl w-full bg-white shadow-md rounded-lg p-8 text-center">
                <div className="inline-flex items-center justify-center h-20 w-20 rounded-full bg-green-100 mx-auto">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                </div>

                <h1 className="mt-6 text-2xl font-semibold text-gray-800">Payment Successful</h1>
                <p className="mt-3 text-gray-600">Thank you! Your payment was completed successfully.</p>

                <div className="mt-6 flex flex-col sm:flex-row sm:justify-center gap-3">
                    <Link href="/" className="inline-block px-5 py-2 rounded-md bg-gray-100 text-gray-800 hover:bg-gray-200">Return Home</Link>
                    <Link href="/" className="inline-block px-5 py-2 rounded-md bg-green-600 text-white hover:bg-green-700">View Orders</Link>
                </div>

                <p className="mt-6 text-sm text-gray-500">A receipt has been sent to your email (if provided).</p>
            </div>
        </main>
    )
}

export default SuccessPage