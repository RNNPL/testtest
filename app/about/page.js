export default function About() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-gray-800 mb-6">About Us</h1>
        <div className="bg-white rounded-lg shadow-md p-8">
          <p className="text-gray-600 text-lg mb-4">
            Welcome to our website! We are dedicated to providing the best service possible.
          </p>
          <p className="text-gray-600 text-lg mb-4">
            Our mission is to help you achieve your goals through innovative solutions and dedicated support.
          </p>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-blue-50 p-4 rounded-lg">
              <h3 className="font-semibold text-blue-800">Our Vision</h3>
              <p className="text-gray-600">To be the leading provider in our industry</p>
            </div>
            <div className="bg-green-50 p-4 rounded-lg">
              <h3 className="font-semibold text-green-800">Our Values</h3>
              <p className="text-gray-600">Integrity, Innovation, Excellence</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}