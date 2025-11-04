
import React from 'react';
import { User } from 'lucide-react';
import { skills } from '../data/portfolioData';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center space-x-3 mb-12">
          <User className="w-8 h-8 text-blue-600" />
          <h2 className="text-4xl font-bold text-gray-900">About Me</h2>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              I'm a passionate developer with experience in building web applications 
              that blend aesthetic design with powerful functionality. My journey in tech started 
              with a curiosity for how things work.
            </p>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
            </p>
            <div className="flex flex-wrap gap-3">
              {['React', 'TypeScript', 'Node.js', 'Python', 'AWS', 'Docker'].map((tech) => (
                <span key={tech} className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium">
                  {tech}
                </span>
              ))}
            </div>
          </div>
          
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-6">Skills & Expertise</h3>
            <div className="space-y-6">
              {skills.map((skill) => (
                <div key={skill.name}>
                  <div className="flex justify-between mb-2">
                    <span className="font-medium text-gray-700">{skill.name}</span>
                    <span className="text-blue-600 font-medium">{skill.level}%</span>
                  </div>
                  <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-blue-600 to-purple-600 rounded-full transition-all duration-1000"
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;