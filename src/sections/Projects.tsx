
import React, { useState } from 'react';
import { Code2, ArrowRight } from 'lucide-react';
import { projectData } from '../data/portfolioData';

// Could be extracted to src/components/ui/ProjectCard.tsx
const ProjectCard: React.FC<{ project: typeof projectData[0] }> = ({ project }) => (
    <div className="group bg-white rounded-2xl overflow-hidden border border-gray-200 hover:shadow-xl transition-all duration-300">
        <div className="h-64 bg-gradient-to-br from-blue-500 to-purple-600 relative overflow-hidden">
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-all"></div>
            <div className="absolute inset-0 flex items-center justify-center">
                <Code2 className="w-20 h-20 text-white/50 group-hover:scale-110 transition-transform" />
            </div>
        </div>
        <div className="p-6">
            <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition">
                {project.title}
            </h3>
            <p className="text-gray-600 mb-4 leading-relaxed">{project.description}</p>
            <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((tech, i) => (
                    <span key={i} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-lg text-sm">
                        {tech}
                    </span>
                ))}
            </div>
            <a
                href={project.link}
                className="inline-flex items-center space-x-2 text-blue-600 font-medium hover:gap-3 transition-all"
            >
                <span>View Project</span>
                <ArrowRight className="w-4 h-4" />
            </a>
        </div>
    </div>
);


const Projects: React.FC = () => {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Web', 'Mobile', 'Design'];
  
  const filteredProjects = filter === 'All' 
    ? projectData
    : projectData.filter(p => p.category === filter);

  return (
    <section id="projects" className="py-24 px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center space-x-3 mb-12">
          <Code2 className="w-8 h-8 text-blue-600" />
          <h2 className="text-4xl font-bold text-gray-900">Featured Projects</h2>
        </div>
        
        <div className="flex flex-wrap gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              className={`px-6 py-2 rounded-lg font-medium transition ${
                filter === category
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {filteredProjects.map((project, index) => (
            <ProjectCard key={index} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;