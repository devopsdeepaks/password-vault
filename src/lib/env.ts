/**
 * Environment Variable Validation
 * Ensures all required environment variables are set before app starts
 */

interface EnvConfig {
  // Database
  DATABASE_URL: string;
  
  // Authentication
  NEXTAUTH_SECRET: string;
  NEXTAUTH_URL: string;
  
  // Encryption
  NEXT_PUBLIC_ENCRYPTION_SECRET: string;
  
  // Optional: Analytics & Monitoring
  NEXT_PUBLIC_GA_ID?: string;
  NEXT_PUBLIC_SENTRY_DSN?: string;
  
  // Node Environment
  NODE_ENV: 'development' | 'production' | 'test';
}

class EnvironmentError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'EnvironmentError';
  }
}

function validateEnv(): EnvConfig {
  const errors: string[] = [];

  // Required variables
  const requiredVars = {
    DATABASE_URL: process.env.DATABASE_URL,
    NEXTAUTH_SECRET: process.env.NEXTAUTH_SECRET,
    NEXTAUTH_URL: process.env.NEXTAUTH_URL,
    NEXT_PUBLIC_ENCRYPTION_SECRET: process.env.NEXT_PUBLIC_ENCRYPTION_SECRET,
  };

  // Check required variables
  Object.entries(requiredVars).forEach(([key, value]) => {
    if (!value) {
      errors.push(`Missing required environment variable: ${key}`);
    }
  });

  // Validate DATABASE_URL format
  if (requiredVars.DATABASE_URL && !requiredVars.DATABASE_URL.startsWith('postgresql://')) {
    errors.push('DATABASE_URL must be a PostgreSQL connection string');
  }

  // Validate DATABASE_URL has SSL mode for production
  if (
    process.env.NODE_ENV === 'production' &&
    requiredVars.DATABASE_URL &&
    !requiredVars.DATABASE_URL.includes('sslmode=require')
  ) {
    console.warn('⚠️  Warning: DATABASE_URL should include sslmode=require in production');
  }

  // Validate NEXTAUTH_SECRET length
  if (
    requiredVars.NEXTAUTH_SECRET &&
    requiredVars.NEXTAUTH_SECRET.length < 32
  ) {
    errors.push('NEXTAUTH_SECRET must be at least 32 characters long');
  }

  // Validate NEXTAUTH_URL format
  if (
    requiredVars.NEXTAUTH_URL &&
    !requiredVars.NEXTAUTH_URL.startsWith('http')
  ) {
    errors.push('NEXTAUTH_URL must be a valid URL starting with http:// or https://');
  }

  // Validate NEXTAUTH_URL is HTTPS in production
  if (
    process.env.NODE_ENV === 'production' &&
    requiredVars.NEXTAUTH_URL &&
    !requiredVars.NEXTAUTH_URL.startsWith('https://')
  ) {
    errors.push('NEXTAUTH_URL must use HTTPS in production');
  }

  // Validate encryption secret length
  if (
    requiredVars.NEXT_PUBLIC_ENCRYPTION_SECRET &&
    requiredVars.NEXT_PUBLIC_ENCRYPTION_SECRET.length < 32
  ) {
    errors.push('NEXT_PUBLIC_ENCRYPTION_SECRET must be at least 32 characters long');
  }

  if (errors.length > 0) {
    throw new EnvironmentError(
      `Environment validation failed:\n${errors.map(e => `  - ${e}`).join('\n')}`
    );
  }

  return {
    DATABASE_URL: requiredVars.DATABASE_URL!,
    NEXTAUTH_SECRET: requiredVars.NEXTAUTH_SECRET!,
    NEXTAUTH_URL: requiredVars.NEXTAUTH_URL!,
    NEXT_PUBLIC_ENCRYPTION_SECRET: requiredVars.NEXT_PUBLIC_ENCRYPTION_SECRET!,
    NEXT_PUBLIC_GA_ID: process.env.NEXT_PUBLIC_GA_ID,
    NEXT_PUBLIC_SENTRY_DSN: process.env.NEXT_PUBLIC_SENTRY_DSN,
    NODE_ENV: (process.env.NODE_ENV || 'development') as EnvConfig['NODE_ENV'],
  };
}

// Validate on module load (only on server-side)
let env: EnvConfig;

if (typeof window === 'undefined') {
  try {
    env = validateEnv();
    console.log('✅ Environment variables validated successfully');
  } catch (error) {
    console.error('❌ Environment validation failed:', error);
    if (process.env.NODE_ENV === 'production') {
      process.exit(1);
    }
    throw error;
  }
}

export { env };
export type { EnvConfig };
