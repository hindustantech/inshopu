import React from 'react'
import { useState } from 'react'

const Home = () => {
    const [showButtons, setShowButtons] = useState(false);

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <div className="p-6 bg-white rounded-xl shadow-md text-center">
                <h1 className="text-2xl font-bold   mb-6">🚧 Site Under Construction 🚧</h1>

                {/* Main button */}


                <button
                    onClick={() => setShowButtons(!showButtons)}
                    className="px-6 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition"
                >
                    Click Me
                </button>

                {/* Hidden buttons (appear after click) */}
                {showButtons && (
                    <div className="mt-6 flex gap-4 justify-center">
                        <button className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition">
                            Button 1
                        </button>
                        <button className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition">
                            Button 2
                        </button>
                    </div>
                )}
            </div>
        </div>)
}

export default Home