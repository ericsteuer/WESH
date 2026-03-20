import { useState } from 'react';
import { Rule } from '../types';

interface RulesSectionProps {
  rules: Rule[];
}

function RulesSection({ rules }: RulesSectionProps) {
  const [isExpanded, setIsExpanded] = useState(true);

  return (
    <section>
      <div 
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex items-center justify-between cursor-pointer hover:opacity-80 transition-opacity mb-4"
      >
        <h2 className="text-2xl font-bold text-gray-800">RULES / NORMS</h2>
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          className={`h-6 w-6 text-gray-600 transform transition-transform duration-300 ${
            isExpanded ? 'rotate-0' : '-rotate-90'
          }`}
          fill="none" 
          viewBox="0 0 24 24" 
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
      <div 
        className={`bg-gray-100 border border-gray-300 rounded-xl overflow-hidden transition-all duration-300 ${
          isExpanded ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        {rules.map((rule, index) => (
          <div 
            key={rule.id} 
            className={`px-6 py-4 hover:bg-gray-200 transition-colors cursor-pointer ${
              index !== rules.length - 1 ? 'border-b border-gray-200' : ''
            }`}
          >
            <div className="font-semibold text-gray-800">{rule.title}</div>
            {rule.description && (
              <div className="text-sm text-gray-600 mt-1">{rule.description}</div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export default RulesSection;
