import React from 'react';

const features = [
  {
    title: "Maximize Card Rewards",
    description: "Maximize rewards on every purchase. Identify top cards for each spend category.",
    bg: "bg-gradient-to-br from-indigo-900/10 via-indigo-900/5 to-indigo-900/10",
    border: "border-indigo-500/30",
    icon: (
      <svg className="w-8 h-8 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
      </svg>
    )
  },
  {
    title: "Manage Cards",
    description: "Easily manage multiple cards, track benefits, & set payment reminders.",
    bg: "bg-gradient-to-br from-rose-900/10 via-rose-900/5 to-rose-900/10",
    border: "border-rose-500/30",
    icon: (
      <svg className="w-8 h-8 text-rose-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path>
      </svg>
    )
  },
  {
    title: "Set Financial Goals",
    description: "Set trip goals or target annual fee waivers with personalized tracking.",
    bg: "bg-gradient-to-br from-amber-900/10 via-amber-900/5 to-amber-900/10",
    border: "border-amber-500/30",
    icon: (
      <svg className="w-8 h-8 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
      </svg>
    )
  },
  {
    title: "Lounge Access",
    description: "Track & find eligible airport & railway lounge access worldwide.",
    bg: "bg-gradient-to-br from-emerald-900/10 via-emerald-900/5 to-emerald-900/10",
    border: "border-emerald-500/30",
    icon: (
      <svg className="w-8 h-8 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
      </svg>
    )
  },
  {
    title: "Credit Card Strategy",
    description: "Get a personalized credit card plan that fits your lifestyle.",
    bg: "bg-gradient-to-br from-orange-900/10 via-orange-900/5 to-orange-900/10",
    border: "border-orange-500/30",
    icon: (
      <svg className="w-8 h-8 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"></path>
      </svg>
    )
  },
  {
    title: "Find & Compare Cards",
    description: "Discover ideal cards. Compare features and apply in minutes.",
    bg: "bg-gradient-to-br from-blue-900/10 via-blue-900/5 to-blue-900/10",
    border: "border-blue-500/30",
    icon: (
      <svg className="w-8 h-8 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
      </svg>
    )
  },
];

const FeatureGrid = () => {
  return (
    <div className="py-20 bg-gradient-to-b from-gray-900 to-black">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center mb-4">
            <span className="h-px w-16 bg-gradient-to-r from-transparent via-red-500 to-transparent"></span>
            <span className="px-4 text-sm font-medium text-red-500 font-['Inter'] tracking-widest">FEATURES</span>
            <span className="h-px w-16 bg-gradient-to-r from-transparent via-red-500 to-transparent"></span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white font-['Bebas_Neue'] tracking-wide leading-tight">
            Elevate Your <span className="text-red-500">Card Experience</span>
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-gray-400 font-['Inter'] text-lg">
            Premium tools designed to maximize your credit card benefits and rewards
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`flex flex-col rounded-xl p-7 ${feature.bg} border ${feature.border} shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group`}
            >
              <div className="mb-6">
                <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-sm border border-white/10 group-hover:border-white/20 mb-5 transition-colors">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-white mb-3 font-['Inter'] tracking-tight">{feature.title}</h3>
                <p className="text-gray-300 font-['Inter'] leading-relaxed">{feature.description}</p>
              </div>
              <div className="mt-auto">
                <button className="inline-flex items-center text-sm font-medium text-red-400 hover:text-red-300 transition-colors group-hover:translate-x-1 duration-300">
                  Learn more
                  <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FeatureGrid;