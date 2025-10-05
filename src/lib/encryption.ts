import CryptoJS from 'crypto-js';

export interface VaultItemData {
  title: string;
  username: string;
  password: string;
  url: string;
  notes: string;
}

/**
 * Encrypts vault item data using AES encryption
 * The encryption key is derived from the user's session
 * We use CryptoJS for client-side AES-256 encryption
 */
export function encryptData(data: VaultItemData, encryptionKey: string): string {
  const jsonString = JSON.stringify(data);
  const encrypted = CryptoJS.AES.encrypt(jsonString, encryptionKey).toString();
  return encrypted;
}

/**
 * Decrypts vault item data
 */
export function decryptData(encryptedData: string, encryptionKey: string): VaultItemData {
  const decrypted = CryptoJS.AES.decrypt(encryptedData, encryptionKey);
  const jsonString = decrypted.toString(CryptoJS.enc.Utf8);
  return JSON.parse(jsonString);
}

/**
 * Generate a user-specific encryption key from their email and a master key
 * In production, this should be more sophisticated (e.g., derived from a user-specific password)
 */
export function generateEncryptionKey(userEmail: string): string {
  // For MVP: Use user email + a client-side secret
  // In production: Consider using a key derived from user's master password
  const clientSecret = process.env.NEXT_PUBLIC_ENCRYPTION_SECRET || 'client-side-secret-key';
  return CryptoJS.SHA256(userEmail + clientSecret).toString();
}
