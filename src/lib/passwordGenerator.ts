export interface PasswordOptions {
  length: number;
  includeUppercase: boolean;
  includeLowercase: boolean;
  includeNumbers: boolean;
  includeSymbols: boolean;
  excludeSimilar: boolean;
}

const UPPERCASE = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const LOWERCASE = 'abcdefghijklmnopqrstuvwxyz';
const NUMBERS = '0123456789';
const SYMBOLS = '!@#$%^&*()_+-=[]{}|;:,.<>?';

// Characters that look similar and can be confusing
const SIMILAR_CHARS = 'il1Lo0O';

export function generatePassword(options: PasswordOptions): string {
  let charset = '';
  const requiredChars: string[] = [];

  if (options.includeUppercase) {
    const chars = options.excludeSimilar 
      ? UPPERCASE.split('').filter(c => !SIMILAR_CHARS.includes(c)).join('')
      : UPPERCASE;
    charset += chars;
    requiredChars.push(chars[Math.floor(Math.random() * chars.length)]);
  }

  if (options.includeLowercase) {
    const chars = options.excludeSimilar 
      ? LOWERCASE.split('').filter(c => !SIMILAR_CHARS.includes(c)).join('')
      : LOWERCASE;
    charset += chars;
    requiredChars.push(chars[Math.floor(Math.random() * chars.length)]);
  }

  if (options.includeNumbers) {
    const chars = options.excludeSimilar 
      ? NUMBERS.split('').filter(c => !SIMILAR_CHARS.includes(c)).join('')
      : NUMBERS;
    charset += chars;
    requiredChars.push(chars[Math.floor(Math.random() * chars.length)]);
  }

  if (options.includeSymbols) {
    charset += SYMBOLS;
    requiredChars.push(SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)]);
  }

  if (charset.length === 0) {
    // Default to lowercase if nothing selected
    charset = LOWERCASE;
    requiredChars.push(charset[Math.floor(Math.random() * charset.length)]);
  }

  // Generate remaining random characters
  const remainingLength = options.length - requiredChars.length;
  const randomChars = Array.from({ length: remainingLength }, () =>
    charset[Math.floor(Math.random() * charset.length)]
  );

  // Combine required and random characters, then shuffle
  const allChars = [...requiredChars, ...randomChars];
  const shuffled = allChars.sort(() => Math.random() - 0.5);

  return shuffled.join('');
}

export function calculatePasswordStrength(password: string): {
  score: number;
  label: string;
  color: string;
} {
  let score = 0;

  // Length
  if (password.length >= 8) score += 1;
  if (password.length >= 12) score += 1;
  if (password.length >= 16) score += 1;

  // Character variety
  if (/[a-z]/.test(password)) score += 1;
  if (/[A-Z]/.test(password)) score += 1;
  if (/[0-9]/.test(password)) score += 1;
  if (/[^a-zA-Z0-9]/.test(password)) score += 1;

  // Determine label and color
  if (score <= 2) return { score, label: 'Weak', color: 'text-red-500' };
  if (score <= 4) return { score, label: 'Fair', color: 'text-orange-500' };
  if (score <= 6) return { score, label: 'Good', color: 'text-yellow-500' };
  return { score, label: 'Strong', color: 'text-green-500' };
}
