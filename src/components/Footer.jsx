import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, ArrowRight } from 'lucide-react';

const Footer = () => {
  const links = [
    {
      title: "Products",
      items: ["PixelStore", "Templates", "Stock Photos", "Illustrations", "Fonts"]
    },
    {
      title: "Company",
      items: ["About Us", "Careers", "Blog", "Press", "Contact"]
    },
    {
      title: "Support",
      items: ["Help Center", "Terms of Service", "Privacy Policy", "Licenses", "FAQ"]
    }
  ];

  return (
    <footer className="bg-black/90 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-16">
        {/* Footer Top */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Info */}
          <div className="lg:col-span-1">
            <h2 className="text-2xl font-bold text-white font-['Bebas_Neue'] tracking-wider mb-4">
              <span className="text-red-500">RICH</span>PIXEL
            </h2>
            <p className="text-gray-400 font-['Inter'] mb-6">
              Premium digital assets for creative professionals and businesses.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Footer Links */}
          {links.map((link, index) => (
            <div key={index}>
              <h3 className="text-lg font-semibold text-white font-['Inter'] mb-5">
                {link.title}
              </h3>
              <ul className="space-y-3">
                {link.items.map((item, itemIndex) => (
                  <li key={itemIndex}>
                    <a 
                      href="#" 
                      className="text-gray-400 font-['Inter'] hover:text-white flex items-center transition-colors group"
                    >
                      <ArrowRight className="w-4 h-4 mr-2 text-red-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-semibold text-white font-['Inter'] mb-5">
              Newsletter
            </h3>
            <p className="text-gray-400 font-['Inter'] mb-4">
              Subscribe to get updates on new products and offers.
            </p>
            <form className="flex">
              <input
                type="email"
                placeholder="Your email"
                className="flex-grow bg-white/5 border border-white/10 rounded-l-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-transparent font-['Inter']"
                required
              />
              <button
                type="submit"
                className="bg-red-500 text-white px-4 py-3 rounded-r-lg font-medium font-['Inter'] hover:bg-red-600 transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 font-['Inter'] text-sm mb-4 md:mb-0">
            © {new Date().getFullYear()} RichPixel. All rights reserved.
          </p>
          <div className="flex space-x-6">
            <a href="#" className="text-gray-500 hover:text-white font-['Inter'] text-sm transition-colors">
              Terms of Service
            </a>
            <a href="#" className="text-gray-500 hover:text-white font-['Inter'] text-sm transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-gray-500 hover:text-white font-['Inter'] text-sm transition-colors">
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;