
import React from 'react';
import { Briefcase } from 'lucide-react';
import { experienceData } from '../data/portfolioData';

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24 px-6 lg:px-8 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center space-x-3 mb-12">
          <Briefcase className="w-8 h-8 text-blue-600" />
          <h2 className="text-4xl font-bold text-gray-900">Experience</h2>
        </div>
        
        <div className="space-y-8">
          {experienceData.map((exp, index) => (
            <div key={index} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition border border-gray-100">
              <div className="flex flex-wrap justify-between items-start mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{exp.role}</h3>
                  <p className="text-blue-600 font-medium">{exp.company}</p>
                </div>
                <span className="px-4 py-2 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium">
                  {exp.period}
                </span>
              </div>
              <p className="text-gray-600 leading-relaxed">{exp.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;