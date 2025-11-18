import React from 'react';


const Hero = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center">
      <div className="max-w-7xl mx-auto px-4 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <div className="space-y-6">
            <h1 className="text-5xl lg:text-6xl font-bold text-gray-900">
              Every Artist Website Should Have
            </h1>
            <p className="text-gray-600 text-lg">
              Professional templates designed specifically for artists and creatives.
            </p>
            <button className="bg-purple-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-purple-700">
              Create Yours
            </button>
          </div>

          <div>
            <img 
              src="https://images.pexels.com/photos/1266808/pexels-photo-1266808.jpeg" 
              alt="Artist Portfolio" 
              className="rounded-2xl shadow-lg w-full h-auto"
            />
          </div>

        </div>
      </div>
    </div>
  );
};

export default Hero;