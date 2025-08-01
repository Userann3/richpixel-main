import React from 'react';

const benefits = [
  {
    title: "Instant Downloads",
    description: "Get immediate access to all your purchases with no waiting time.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path>
      </svg>
    )
  },
  {
    title: "Royalty-Free Licenses",
    description: "Use your assets anywhere with our flexible licensing options.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
      </svg>
    )
  },
  {
    title: "High-Quality Files",
    description: "Premium quality assets crafted by professional designers.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
      </svg>
    )
  },
  {
    title: "Affordable Pricing",
    description: "Professional assets at prices everyone can afford.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
      </svg>
    )
  },
  {
    title: "Lifetime Access",
    description: "Download and use your assets forever with no expiration.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
      </svg>
    )
  }
];

const BenefitsSection = () => {
  return (
    <div className="py-20 bg-gradient-to-b from-gray-900 to-black relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-20">
        <div className="absolute top-1/3 left-1/4 w-64 h-64 rounded-full bg-indigo-500/30 blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/3 w-80 h-80 rounded-full bg-amber-500/30 blur-3xl"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center mb-4">
            <span className="h-px w-16 bg-gradient-to-r from-transparent via-red-500 to-transparent"></span>
            <span className="px-4 text-sm font-medium text-red-500 font-['Inter'] tracking-widest">BENEFITS</span>
            <span className="h-px w-16 bg-gradient-to-r from-transparent via-red-500 to-transparent"></span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white font-['Bebas_Neue'] tracking-wide leading-tight">
            Why Choose <span className="text-red-500">Our Products</span>
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-gray-400 font-['Inter'] text-lg">
            Premium advantages that set us apart from the competition
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {benefits.map((benefit, index) => (
            <div 
              key={index}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-7 hover:border-white/20 transition-all duration-300 hover:-translate-y-2 group"
            >
              <div className="w-14 h-14 flex items-center justify-center rounded-lg bg-gradient-to-br from-white/5 to-white/10 border border-white/10 mb-6 text-red-400 group-hover:text-white transition-colors mx-auto">
                {benefit.icon}
              </div>
              
              <h3 className="text-xl font-semibold text-white mb-3 font-['Inter'] tracking-tight text-center">
                {benefit.title}
              </h3>
              <p className="text-gray-300 font-['Inter'] leading-relaxed text-center">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BenefitsSection;