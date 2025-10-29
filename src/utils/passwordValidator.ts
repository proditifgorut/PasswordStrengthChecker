import { PasswordCriteria, PasswordStrength } from '../types/password';

const commonPatterns = [
  '123456', 'password', '12345678', 'qwerty', '123456789',
  '12345', '1234', '111111', '1234567', 'dragon',
  '123123', 'baseball', 'iloveyou', 'trustno1', '1234567890',
  'superman', 'qazwsx', 'michael', 'football', 'welcome'
];

export const checkPasswordCriteria = (password: string): PasswordCriteria => {
  return {
    minLength: password.length >= 8,
    hasUpperCase: /[A-Z]/.test(password),
    hasLowerCase: /[a-z]/.test(password),
    hasNumber: /[0-9]/.test(password),
    hasSpecialChar: /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password),
    hasNoCommonPatterns: !commonPatterns.some(pattern => 
      password.toLowerCase().includes(pattern)
    )
  };
};

export const calculatePasswordStrength = (password: string): PasswordStrength => {
  if (!password) {
    return {
      score: 0,
      level: 'very-weak',
      label: 'Sangat Lemah',
      color: 'bg-gray-300',
      suggestions: ['Mulai mengetik password Anda']
    };
  }

  const criteria = checkPasswordCriteria(password);
  let score = 0;
  const suggestions: string[] = [];

  if (criteria.minLength) score += 20;
  else suggestions.push('Gunakan minimal 8 karakter');

  if (criteria.hasUpperCase) score += 15;
  else suggestions.push('Tambahkan huruf besar (A-Z)');

  if (criteria.hasLowerCase) score += 15;
  else suggestions.push('Tambahkan huruf kecil (a-z)');

  if (criteria.hasNumber) score += 15;
  else suggestions.push('Tambahkan angka (0-9)');

  if (criteria.hasSpecialChar) score += 20;
  else suggestions.push('Tambahkan karakter khusus (!@#$%^&*)');

  if (criteria.hasNoCommonPatterns) score += 15;
  else suggestions.push('Hindari password yang umum digunakan');

  if (password.length >= 12) score += 10;
  else if (password.length >= 10) score += 5;

  if (password.length >= 16) score += 5;

  if (score <= 20) {
    return {
      score,
      level: 'very-weak',
      label: 'Sangat Lemah',
      color: 'bg-red-500',
      suggestions: [...suggestions, 'Password ini sangat mudah ditebak']
    };
  } else if (score <= 40) {
    return {
      score,
      level: 'weak',
      label: 'Lemah',
      color: 'bg-orange-500',
      suggestions: [...suggestions, 'Password ini masih cukup lemah']
    };
  } else if (score <= 60) {
    return {
      score,
      level: 'fair',
      label: 'Cukup',
      color: 'bg-yellow-500',
      suggestions: [...suggestions, 'Password cukup baik, tapi bisa lebih kuat']
    };
  } else if (score <= 80) {
    return {
      score,
      level: 'good',
      label: 'Baik',
      color: 'bg-lime-500',
      suggestions: suggestions.length > 0 ? suggestions : ['Password sudah baik, pertimbangkan untuk menambahkan lebih banyak karakter']
    };
  } else if (score <= 95) {
    return {
      score,
      level: 'strong',
      label: 'Kuat',
      color: 'bg-green-500',
      suggestions: suggestions.length > 0 ? suggestions : ['Password sangat kuat! Pastikan untuk menyimpannya dengan aman']
    };
  } else {
    return {
      score: 100,
      level: 'very-strong',
      label: 'Sangat Kuat',
      color: 'bg-emerald-600',
      suggestions: ['Password Anda sangat kuat! Jangan pernah membagikannya dengan siapapun']
    };
  }
};

export const getPasswordTips = (): string[] => {
  return [
    'Gunakan kombinasi huruf besar, huruf kecil, angka, dan karakter khusus',
    'Buat password minimal 12 karakter untuk keamanan maksimal',
    'Hindari menggunakan informasi pribadi seperti nama atau tanggal lahir',
    'Jangan gunakan password yang sama untuk beberapa akun',
    'Pertimbangkan menggunakan password manager untuk menyimpan password',
    'Ganti password secara berkala, terutama untuk akun penting',
    'Aktifkan autentikasi dua faktor (2FA) jika tersedia'
  ];
};
