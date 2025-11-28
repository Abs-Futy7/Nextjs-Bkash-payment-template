import React from 'react'
import Link from 'next/link'

const CancelPage = () => {
    return (
        <main className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
            <div className="max-w-xl w-full bg-white shadow-md rounded-lg p-8 text-center">
                <div className="inline-flex items-center justify-center h-20 w-20 rounded-full bg-red-100 mx-auto">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </div>

                <h1 className="mt-6 text-2xl font-semibold text-gray-800">Payment Cancelled</h1>
                <p className="mt-3 text-gray-600">Your payment was not completed. No charges were made.</p>

                <div className="mt-6 flex flex-col sm:flex-row sm:justify-center gap-3">
                    <Link href="/" className="inline-block px-5 py-2 rounded-md bg-gray-100 text-gray-800 hover:bg-gray-200">Return Home</Link>
                    <Link href="/" className="inline-block px-5 py-2 rounded-md bg-red-600 text-white hover:bg-red-700">Try Again</Link>
                </div>

                <p className="mt-6 text-sm text-gray-500">If you believe this is an error, please contact support.</p>
            </div>
        </main>
    )
}

export default CancelPage