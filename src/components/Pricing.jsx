import React from 'react';

const Pricing = () => {
  return (
    <section className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center mb-16 text-white font-['Bebas_Neue'] tracking-wider">
          OUR <span className="text-red-500">PRICING</span>
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Basic Plan */}
          <div className="bg-gradient-to-b from-white/5 to-transparent rounded-xl border border-white/10 overflow-hidden transition-all hover:border-white/30 hover:-translate-y-2">
            <div className="p-8 h-full flex flex-col">
              <div className="mb-6">
                <h3 className="text-2xl font-semibold text-white mb-2 font-['Inter']">Basic Edit</h3>
                <p className="text-white/60 font-['Inter']">Perfect for simple projects</p>
              </div>
              
              <div className="mb-8">
                <span className="text-5xl font-bold text-white font-['Bebas_Neue'] tracking-wide">$99</span>
                <span className="text-white/40 font-['Inter']"> / project</span>
              </div>
              
              <ul className="mb-8 space-y-4 flex-grow">
                <li className="flex items-start text-white/80 font-['Inter']">
                  <svg className="w-5 h-5 text-red-500 mr-3 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                  Up to 5 minutes of footage
                </li>
                <li className="flex items-start text-white/80 font-['Inter']">
                  <svg className="w-5 h-5 text-red-500 mr-3 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                  Basic color correction
                </li>
                <li className="flex items-start text-white/80 font-['Inter']">
                  <svg className="w-5 h-5 text-red-500 mr-3 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                  Simple transitions
                </li>
              </ul>
              
              <button className="w-full bg-white/5 text-white py-4 rounded-lg hover:bg-white/10 transition-colors border border-white/10 font-['Inter'] font-medium text-lg">
                Get Started
              </button>
            </div>
          </div>

          {/* Standard Plan (Featured) */}
          <div className="bg-gradient-to-b from-red-500/10 to-transparent rounded-xl border-2 border-red-500/50 overflow-hidden transition-all hover:border-red-500 hover:-translate-y-2 relative">
            <div className="absolute top-5 right-5 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full font-['Inter'] tracking-wide">
              POPULAR
            </div>
            <div className="p-8 h-full flex flex-col">
              <div className="mb-6">
                <h3 className="text-2xl font-semibold text-white mb-2 font-['Inter']">Standard Edit</h3>
                <p className="text-white/60 font-['Inter']">Ideal for professional content</p>
              </div>
              
              <div className="mb-8">
                <span className="text-5xl font-bold text-white font-['Bebas_Neue'] tracking-wide">$199</span>
                <span className="text-white/40 font-['Inter']"> / project</span>
              </div>
              
              <ul className="mb-8 space-y-4 flex-grow">
                <li className="flex items-start text-white/80 font-['Inter']">
                  <svg className="w-5 h-5 text-red-500 mr-3 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                  Up to 15 minutes of footage
                </li>
                <li className="flex items-start text-white/80 font-['Inter']">
                  <svg className="w-5 h-5 text-red-500 mr-3 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                  Advanced color grading
                </li>
                <li className="flex items-start text-white/80 font-['Inter']">
                  <svg className="w-5 h-5 text-red-500 mr-3 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                  Custom transitions
                </li>
                <li className="flex items-start text-white/80 font-['Inter']">
                  <svg className="w-5 h-5 text-red-500 mr-3 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                  Basic sound design
                </li>
              </ul>
              
              <button className="w-full bg-red-500 text-white py-4 rounded-lg hover:bg-red-600 transition-colors font-['Inter'] font-medium text-lg">
                Get Started
              </button>
            </div>
          </div>

          {/* Premium Plan */}
          <div className="bg-gradient-to-b from-white/5 to-transparent rounded-xl border border-white/10 overflow-hidden transition-all hover:border-white/30 hover:-translate-y-2">
            <div className="p-8 h-full flex flex-col">
              <div className="mb-6">
                <h3 className="text-2xl font-semibold text-white mb-2 font-['Inter']">Premium Edit</h3>
                <p className="text-white/60 font-['Inter']">For high-end productions</p>
              </div>
              
              <div className="mb-8">
                <span className="text-5xl font-bold text-white font-['Bebas_Neue'] tracking-wide">$399</span>
                <span className="text-white/40 font-['Inter']"> / project</span>
              </div>
              
              <ul className="mb-8 space-y-4 flex-grow">
                <li className="flex items-start text-white/80 font-['Inter']">
                  <svg className="w-5 h-5 text-red-500 mr-3 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                  Up to 30 minutes of footage
                </li>
                <li className="flex items-start text-white/80 font-['Inter']">
                  <svg className="w-5 h-5 text-red-500 mr-3 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                  Cinematic color grading
                </li>
                <li className="flex items-start text-white/80 font-['Inter']">
                  <svg className="w-5 h-5 text-red-500 mr-3 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                  Advanced transitions & effects
                </li>
                <li className="flex items-start text-white/80 font-['Inter']">
                  <svg className="w-5 h-5 text-red-500 mr-3 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                  Professional sound design
                </li>
                <li className="flex items-start text-white/80 font-['Inter']">
                  <svg className="w-5 h-5 text-red-500 mr-3 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                  2 rounds of revisions
                </li>
              </ul>
              
              <button className="w-full bg-white/5 text-white py-4 rounded-lg hover:bg-white/10 transition-colors border border-white/10 font-['Inter'] font-medium text-lg">
                Get Started
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;