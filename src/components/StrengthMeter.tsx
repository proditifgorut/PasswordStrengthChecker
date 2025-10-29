import React from 'react';
import { PasswordStrength } from '../types/password';

interface StrengthMeterProps {
  strength: PasswordStrength;
}

const StrengthMeter: React.FC<StrengthMeterProps> = ({ strength }) => {
  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center">
        <span className="text-sm font-medium text-gray-700">Kekuatan Password:</span>
        <span className={`text-sm font-bold ${
          strength.level === 'very-weak' ? 'text-red-500' :
          strength.level === 'weak' ? 'text-orange-500' :
          strength.level === 'fair' ? 'text-yellow-500' :
          strength.level === 'good' ? 'text-lime-500' :
          strength.level === 'strong' ? 'text-green-500' :
          'text-emerald-600'
        }`}>
          {strength.label}
        </span>
      </div>
      
      <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
        <div
          className={`h-full ${strength.color} transition-all duration-300 ease-out rounded-full`}
          style={{ width: `${strength.score}%` }}
        />
      </div>
      
      <div className="text-xs text-gray-500 text-right">
        {strength.score}% dari 100%
      </div>
    </div>
  );
};

export default StrengthMeter;
