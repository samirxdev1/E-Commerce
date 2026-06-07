import React from 'react'

const Home = () => {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <div className="h-screen bg-blue-500 flex items-center justify-center">
        <h1 className="text-4xl font-bold text-white">Hero Section</h1>
      </div>

      {/* Block 1 */}
      <div className="h-screen bg-purple-500 flex items-center justify-center">
        <h2 className="text-3xl font-bold text-white">Block 1</h2>
      </div>

      {/* Block 2 */}
      <div className="h-screen bg-green-500 flex items-center justify-center">
        <h2 className="text-3xl font-bold text-white">Block 2</h2>
      </div>

      {/* Block 3 */}
      <div className="h-screen bg-red-500 flex items-center justify-center">
        <h2 className="text-3xl font-bold text-white">Block 3</h2>
      </div>

      {/* Block 4 */}
      <div className="h-screen bg-yellow-500 flex items-center justify-center">
        <h2 className="text-3xl font-bold text-white">Block 4</h2>
      </div>

      {/* Block 5 */}
      <div className="h-screen bg-pink-500 flex items-center justify-center">
        <h2 className="text-3xl font-bold text-white">Block 5</h2>
      </div>

      {/* Footer */}
      <div className="h-screen bg-gray-800 flex items-center justify-center">
        <h2 className="text-3xl font-bold text-white">Footer Section</h2>
      </div>
    </div>
  )
}

export default Home