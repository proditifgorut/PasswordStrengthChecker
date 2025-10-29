import React, { useState, useEffect } from 'react';
import { Lock, RefreshCw } from 'lucide-react';
import PasswordInput from './components/PasswordInput';
import StrengthMeter from './components/StrengthMeter';
import CriteriaList from './components/CriteriaList';
import SuggestionsList from './components/SuggestionsList';
import SecurityTips from './components/SecurityTips';
import { calculatePasswordStrength, checkPasswordCriteria } from './utils/passwordValidator';
import { PasswordStrength, PasswordCriteria } from './types/password';

function App() {
  const [password, setPassword] = useState('');
  const [strength, setStrength] = useState<PasswordStrength>({
    score: 0,
    level: 'very-weak',
    label: 'Sangat Lemah',
    color: 'bg-gray-300',
    suggestions: []
  });
  const [criteria, setCriteria] = useState<PasswordCriteria>({
    minLength: false,
    hasUpperCase: false,
    hasLowerCase: false,
    hasNumber: false,
    hasSpecialChar: false,
    hasNoCommonPatterns: false
  });

  useEffect(() => {
    const newStrength = calculatePasswordStrength(password);
    const newCriteria = checkPasswordCriteria(password);
    setStrength(newStrength);
    setCriteria(newCriteria);
  }, [password]);

  const handleClear = () => {
    setPassword('');
  };

  const generateStrongPassword = () => {
    const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const lowercase = 'abcdefghijklmnopqrstuvwxyz';
    const numbers = '0123456789';
    const special = '!@#$%^&*()_+-=[]{}|;:,.<>?';
    const all = uppercase + lowercase + numbers + special;
    
    let password = '';
    password += uppercase[Math.floor(Math.random() * uppercase.length)];
    password += lowercase[Math.floor(Math.random() * lowercase.length)];
    password += numbers[Math.floor(Math.random() * numbers.length)];
    password += special[Math.floor(Math.random() * special.length)];
    
    for (let i = 4; i < 16; i++) {
      password += all[Math.floor(Math.random() * all.length)];
    }
    
    setPassword(password.split('').sort(() => Math.random() - 0.5).join(''));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div className="container mx-auto px-4 py-8 md:py-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl mb-4 shadow-lg">
              <Lock className="text-white" size={32} />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
              Password Strength Checker
            </h1>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Periksa kekuatan password Anda dan dapatkan saran untuk meningkatkan keamanan akun Anda
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 mb-6">
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Masukkan Password
                </label>
                <PasswordInput value={password} onChange={setPassword} />
                <div className="flex gap-2 mt-3">
                  <button
                    onClick={handleClear}
                    className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                  >
                    Hapus
                  </button>
                  <button
                    onClick={generateStrongPassword}
                    className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all shadow-md hover:shadow-lg"
                  >
                    <RefreshCw size={16} />
                    Generate Password Kuat
                  </button>
                </div>
              </div>

              {password && (
                <>
                  <StrengthMeter strength={strength} />
                  <CriteriaList criteria={criteria} />
                  <SuggestionsList suggestions={strength.suggestions} />
                </>
              )}
            </div>
          </div>

          <SecurityTips />

          <div className="mt-8 text-center">
            <p className="text-sm text-gray-500">
              Catatan: Password Anda tidak disimpan atau dikirim ke server manapun. Semua pengecekan dilakukan di browser Anda.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
