import React from 'react';
import { Check, X } from 'lucide-react';
import { PasswordCriteria } from '../types/password';

interface CriteriaListProps {
  criteria: PasswordCriteria;
}

const CriteriaList: React.FC<CriteriaListProps> = ({ criteria }) => {
  const criteriaItems = [
    { key: 'minLength', label: 'Minimal 8 karakter', met: criteria.minLength },
    { key: 'hasUpperCase', label: 'Huruf besar (A-Z)', met: criteria.hasUpperCase },
    { key: 'hasLowerCase', label: 'Huruf kecil (a-z)', met: criteria.hasLowerCase },
    { key: 'hasNumber', label: 'Angka (0-9)', met: criteria.hasNumber },
    { key: 'hasSpecialChar', label: 'Karakter khusus (!@#$%)', met: criteria.hasSpecialChar },
    { key: 'hasNoCommonPatterns', label: 'Bukan password umum', met: criteria.hasNoCommonPatterns }
  ];

  return (
    <div className="space-y-2">
      <h3 className="text-sm font-semibold text-gray-700 mb-3">Kriteria Keamanan:</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
        {criteriaItems.map((item) => (
          <div
            key={item.key}
            className={`flex items-center gap-2 p-2 rounded-lg transition-all ${
              item.met ? 'bg-green-50 border border-green-200' : 'bg-gray-50 border border-gray-200'
            }`}
          >
            <div className={`flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center ${
              item.met ? 'bg-green-500' : 'bg-gray-300'
            }`}>
              {item.met ? (
                <Check size={14} className="text-white" />
              ) : (
                <X size={14} className="text-white" />
              )}
            </div>
            <span className={`text-sm ${item.met ? 'text-green-700 font-medium' : 'text-gray-600'}`}>
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CriteriaList;
