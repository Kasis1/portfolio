
import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 px-6 lg:px-8 bg-gradient-to-br from-blue-50 to-purple-50">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-5xl font-bold text-gray-900 mb-6">Let's Build Something Amazing</h2>
        <p className="text-xl text-gray-600 mb-12 leading-relaxed">
          I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
        </p>
        
        <div className="flex flex-wrap justify-center gap-6 mb-12">
          <a
            href="mailto:kasisthapa@gmail.com"
            className="flex items-center space-x-3 px-8 py-4 bg-white text-gray-900 rounded-xl hover:shadow-lg transition border border-gray-200"
          >
            <Mail className="w-6 h-6 text-blue-600" />
            <span className="font-medium">kasisthapa@gmail.com</span>
          </a>
        </div>

        <div className="flex justify-center space-x-6">
          <a
            href="https://github.com/Kasis1"
            target="_blank"
            rel="noopener noreferrer"
            className="w-14 h-14 flex items-center justify-center bg-white rounded-full hover:shadow-lg transition border border-gray-200 hover:border-blue-600 group"
          >
            <Github className="w-6 h-6 text-gray-700 group-hover:text-blue-600" />
          </a>
          <a
            href="https://www.linkedin.com/in/kasis-thapa-0925b9262/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-14 h-14 flex items-center justify-center bg-white rounded-full hover:shadow-lg transition border border-gray-200 hover:border-blue-600 group"
          >
            <Linkedin className="w-6 h-6 text-gray-700 group-hover:text-blue-600" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;