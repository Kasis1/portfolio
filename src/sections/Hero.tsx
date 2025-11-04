
import React, { useState, useEffect } from 'react';
import { Sparkles, ArrowRight, Code2 } from 'lucide-react';

const Hero: React.FC = () => {
  const [text, setText] = useState('');
  const fullText = 'Full Stack Developer';
  
  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index <= fullText.length) {
        setText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 100);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="home" className="min-h-screen flex items-center pt-20 px-6 lg:px-8 bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* ... (rest of the Hero component logic) ... */}
      <div className="max-w-6xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center space-x-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-full mb-6">
              <Sparkles className="w-4 h-4" />
              <span className="text-sm font-medium">Available for work</span>
            </div>
            <h1 className="text-5xl lg:text-7xl font-bold text-gray-900 mb-6">
              Hi, I'm <span className="text-blue-600">Kasis Thapa</span>
            </h1>
            <div className="h-12 mb-6">
              <p className="text-2xl lg:text-3xl text-gray-600 font-mono">
                {text}<span className="animate-pulse">|</span>
              </p>
            </div>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              I craft exceptional digital experiences through clean code and innovative design. 
              Specialized in building scalable web applications that make a difference.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#contact"
                className="px-8 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition flex items-center space-x-2 shadow-lg shadow-blue-600/30"
              >
                <span>Get in touch</span>
                <ArrowRight className="w-5 h-5" />
              </a>
              <a
                href="#projects"
                className="px-8 py-4 border-2 border-gray-900 text-gray-900 rounded-lg hover:bg-gray-900 hover:text-white transition"
              >
                View my work
              </a>
            </div>
          </div>
          
          <div className="relative">
            <div className="w-full h-[500px] bg-gradient-to-br from-blue-600 to-purple-600 rounded-3xl shadow-2xl overflow-hidden">
              <div className="absolute inset-0 bg-black/20"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Code2 className="w-32 h-32 text-white/30" />
              </div>
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-yellow-400 rounded-full blur-3xl opacity-50"></div>
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-blue-400 rounded-full blur-3xl opacity-50"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;