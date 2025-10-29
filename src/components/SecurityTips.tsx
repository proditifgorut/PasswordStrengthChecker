import React from 'react';
import { Shield, Lightbulb } from 'lucide-react';
import { getPasswordTips } from '../utils/passwordValidator';

const SecurityTips: React.FC = () => {
  const tips = getPasswordTips();

  return (
    <div className="bg-gradient-to-br from-purple-50 to-indigo-50 border border-purple-200 rounded-lg p-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center">
          <Shield className="text-white" size={22} />
        </div>
        <h3 className="text-lg font-bold text-gray-800">Tips Keamanan Password</h3>
      </div>
      
      <div className="space-y-3">
        {tips.map((tip, index) => (
          <div key={index} className="flex items-start gap-3 group">
            <div className="flex-shrink-0 w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center mt-0.5 group-hover:bg-purple-200 transition-colors">
              <Lightbulb size={14} className="text-purple-600" />
            </div>
            <p className="text-sm text-gray-700 leading-relaxed">{tip}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SecurityTips;
