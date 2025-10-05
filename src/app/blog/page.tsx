// src/app/blog/page.tsx
export default function Blog() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Insights from the Road</h1>
        <p className="text-xl text-gray-600">Stories, Tips & Tools for the Minimalist Traveler</p>
        <p className="text-lg text-gray-500 mt-2">Explore the World, One Post at a Time</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 mb-16">
        {/* Packing Tips */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="bg-gray-200 h-48 rounded-lg mb-4 flex items-center justify-center">
            <span className="text-gray-500">Packing tips image</span>
          </div>
          <h2 className="text-2xl font-bold mb-3">Packing Tips</h2>
          <p className="text-gray-600 mb-4">
            Master the Art of Traveling Light. Learn how to pack smarter, not heavier.
          </p>
          <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
            Read Articles
          </button>
        </div>

        {/* Gear Reviews */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="bg-gray-200 h-48 rounded-lg mb-4 flex items-center justify-center">
            <span className="text-gray-500">Gear reviews image</span>
          </div>
          <h2 className="text-2xl font-bold mb-3">Gear Reviews</h2>
          <p className="text-gray-600 mb-4">
            {"Tested & Trusted Travel Essentials. Find out what's worth your money."}
          </p>
          <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
            Read Articles
          </button>
        </div>
      </div>

      <div className="text-center">
        <h2 className="text-3xl font-bold mb-6">Why This Blog Exists</h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          We believe travel should be freeing, not frustrating. This blog is your go-to resource 
          for minimalist travel strategies, gear that works, and stories that inspire.
        </p>
      </div>
    </div>
  );
}