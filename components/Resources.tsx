
import React from 'react';
import { EDUCATIONAL_RESOURCES } from '../constants';

const Resources: React.FC = () => {
  return (
    <div className="bg-gray-800/50 rounded-xl p-6 shadow-lg border border-gray-700/50">
      <h2 className="text-xl font-bold mb-4 text-yellow-300">Resources</h2>
      <div className="space-y-4">
        {EDUCATIONAL_RESOURCES.map(resource => (
          <div key={resource.grade}>
            <h3 className="font-semibold text-gray-300 mb-2">{resource.grade}</h3>
            <ul className="space-y-2">
              {resource.links.map(link => (
                <li key={link.name}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300 hover:underline transition-colors"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Resources;
