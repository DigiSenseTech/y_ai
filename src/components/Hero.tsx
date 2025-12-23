export default function Hero() {
  return (
    <section id="home" className="pt-20 pb-20 bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            Welcome to <span className="text-blue-600">Y.AI</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Your ultimate AI hub platform. Discover, integrate, and leverage the power of artificial intelligence 
            to transform your business and accelerate innovation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg">
              Explore AI Tools
            </button>
            <button className="border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-600 hover:text-white transition-colors">
              Watch Demo
            </button>
          </div>
        </div>
        
        {/* Hero Image/Animation Placeholder */}
        <div className="mt-16 flex justify-center">
          <div className="w-full max-w-4xl bg-white rounded-xl shadow-2xl p-8">
            <div className="bg-gradient-to-r from-blue-400 to-purple-500 h-64 rounded-lg flex items-center justify-center">
              <div className="text-white text-center">
                <div className="text-6xl mb-4">🤖</div>
                <p className="text-xl font-semibold">AI Platform Dashboard</p>
                <p className="text-sm opacity-80">Interactive demo coming soon</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}