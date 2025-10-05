'use client';

import { useState, useEffect, useCallback } from 'react';
import { useSession, signOut } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { generatePassword, calculatePasswordStrength, PasswordOptions } from '@/lib/passwordGenerator';
import { encryptData, decryptData, generateEncryptionKey, VaultItemData } from '@/lib/encryption';

interface VaultItem {
  _id: string;
  encryptedData: string;
}

export default function Dashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [darkMode, setDarkMode] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);
  const [showImportModal, setShowImportModal] = useState(false);

  // Password Generator State
  const [generatedPassword, setGeneratedPassword] = useState('');
  const [passwordOptions, setPasswordOptions] = useState<PasswordOptions>({
    length: 16,
    includeUppercase: true,
    includeLowercase: true,
    includeNumbers: true,
    includeSymbols: true,
    excludeSimilar: true,
  });

  // Vault State
  const [vaultItems, setVaultItems] = useState<VaultItem[]>([]);
  const [decryptedItems, setDecryptedItems] = useState<Map<string, VaultItemData>>(new Map());
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingItem, setEditingItem] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // New/Edit Item Form State
  const [formData, setFormData] = useState<VaultItemData>({
    title: '',
    username: '',
    password: '',
    url: '',
    notes: '',
  });

  // Load dark mode preference on mount
  useEffect(() => {
    const savedDarkMode = localStorage.getItem('darkMode') === 'true';
    setDarkMode(savedDarkMode);
    if (savedDarkMode) {
      document.documentElement.classList.add('dark');
    }
  }, []);

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/signin');
    }
  }, [status, router]);

  const fetchVaultItems = useCallback(async () => {
    try {
      const response = await fetch('/api/vault');
      const data = await response.json();
      if (response.ok) {
        setVaultItems(data.items);
        // Decrypt items
        const encryptionKey = generateEncryptionKey(session?.user?.email || '');
        const newDecrypted = new Map<string, VaultItemData>();
        data.items.forEach((item: VaultItem) => {
          try {
            const decrypted = decryptData(item.encryptedData, encryptionKey);
            newDecrypted.set(item._id, decrypted);
          } catch {
            console.error('Failed to decrypt item', item._id);
          }
        });
        setDecryptedItems(newDecrypted);
      }
    } catch (error) {
      console.error('Failed to fetch vault items:', error);
    }
  }, [session?.user?.email]);

  useEffect(() => {
    if (session?.user) {
      fetchVaultItems();
    }
  }, [session, fetchVaultItems]);

  useEffect(() => {
    // Generate initial password
    handleGeneratePassword();
  }, []);

  useEffect(() => {
    // Apply dark mode and save preference
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('darkMode', 'true');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('darkMode', 'false');
    }
  }, [darkMode]);

  const handleGeneratePassword = useCallback(() => {
    const password = generatePassword(passwordOptions);
    setGeneratedPassword(password);
  }, [passwordOptions]);

  useEffect(() => {
    handleGeneratePassword();
  }, [passwordOptions, handleGeneratePassword]);

  const copyToClipboard = async (text: string, id?: string) => {
    await navigator.clipboard.writeText(text);
    if (id) {
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 15000); // Clear after 15 seconds
    }
  };

  const handleSaveItem = async () => {
    if (!session?.user?.email) return;
    
    setLoading(true);
    try {
      const encryptionKey = generateEncryptionKey(session.user.email);
      const encryptedData = encryptData(formData, encryptionKey);

      const url = editingItem ? `/api/vault/${editingItem}` : '/api/vault';
      const method = editingItem ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ encryptedData }),
      });

      if (response.ok) {
        await fetchVaultItems();
        setShowAddModal(false);
        setEditingItem(null);
        setFormData({ title: '', username: '', password: '', url: '', notes: '' });
      }
    } catch (error) {
      console.error('Failed to save item:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleEditItem = (itemId: string) => {
    const item = decryptedItems.get(itemId);
    if (item) {
      setFormData(item);
      setEditingItem(itemId);
      setShowAddModal(true);
    }
  };

  const handleDeleteItem = async (itemId: string) => {
    if (!confirm('Are you sure you want to delete this item?')) return;

    try {
      const response = await fetch(`/api/vault/${itemId}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        await fetchVaultItems();
      }
    } catch (error) {
      console.error('Failed to delete item:', error);
    }
  };

  const filteredItems = vaultItems.filter((item) => {
    const decrypted = decryptedItems.get(item._id);
    if (!decrypted) return false;
    const query = searchQuery.toLowerCase();
    return (
      decrypted.title.toLowerCase().includes(query) ||
      decrypted.username.toLowerCase().includes(query) ||
      decrypted.url.toLowerCase().includes(query)
    );
  });

  const passwordStrength = calculatePasswordStrength(generatedPassword);

  // Export all vault items to JSON (encrypted format)
  const handleExportVault = () => {
    // Export the encrypted data directly - can only be imported back to this platform
    const exportData = {
      version: '1.0',
      exportDate: new Date().toISOString(),
      userEmail: session?.user?.email,
      items: vaultItems.map((item) => ({
        id: item._id,
        encryptedData: item.encryptedData,
      })),
    };

    const dataStr = JSON.stringify(exportData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `password-vault-export-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setShowExportModal(false);
  };

  // Import vault items from JSON (encrypted format)
  const handleImportVault = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file || !session?.user?.email) return;

    try {
      const text = await file.text();
      const importData = JSON.parse(text);
      
      // Validate encrypted export format
      if (!importData.version || !importData.items || !Array.isArray(importData.items)) {
        alert('Invalid file format. Please upload a valid vault export file from this platform.');
        return;
      }

      // Verify the export is for the same user (optional check)
      if (importData.userEmail && importData.userEmail !== session.user.email) {
        const confirmImport = confirm(
          `This export was created for ${importData.userEmail}, but you are logged in as ${session.user.email}. ` +
          'The passwords may not decrypt correctly. Continue anyway?'
        );
        if (!confirmImport) {
          event.target.value = ''; // Reset file input
          return;
        }
      }

      setLoading(true);
      const encryptionKey = generateEncryptionKey(session.user.email);

      // Try to decrypt and re-import each item
      let successCount = 0;
      let errorCount = 0;

      for (const item of importData.items) {
        try {
          // Try to decrypt the data to verify it's valid
          const decrypted = decryptData(item.encryptedData, encryptionKey);
          
          // If decryption succeeds, re-encrypt and save (ensures fresh encryption)
          const reEncryptedData = encryptData(decrypted, encryptionKey);
          const response = await fetch('/api/vault', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ encryptedData: reEncryptedData }),
          });
          
          if (response.ok) {
            successCount++;
          } else {
            errorCount++;
          }
        } catch (decryptError) {
          console.error('Failed to decrypt item:', decryptError);
          errorCount++;
        }
      }

      await fetchVaultItems();
      setShowImportModal(false);
      
      if (errorCount === 0) {
        alert(`✅ Successfully imported all ${successCount} items!`);
      } else {
        alert(
          `Import completed:\n` +
          `✅ Successfully imported: ${successCount} items\n` +
          `❌ Failed to import: ${errorCount} items\n\n` +
          `Failed items may be corrupted or encrypted with a different account.`
        );
      }
      
      // Reset file input
      event.target.value = '';
    } catch (error) {
      console.error('Import error:', error);
      alert('Failed to import vault. Please check the file format and ensure it was exported from this platform.');
      event.target.value = ''; // Reset file input
    } finally {
      setLoading(false);
    }
  };

  if (status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="text-xl text-gray-600 dark:text-gray-400">Loading...</div>
      </div>
    );
  }

  if (!session) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">🔐 Password Vault</h1>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setShowExportModal(true)}
                className="px-3 py-2 text-sm font-medium text-indigo-700 dark:text-indigo-300 bg-indigo-100 dark:bg-indigo-900/30 hover:bg-indigo-200 dark:hover:bg-indigo-900/50 rounded-lg transition-colors"
                title="Export vault"
              >
                📥 Export
              </button>
              <button
                onClick={() => setShowImportModal(true)}
                className="px-3 py-2 text-sm font-medium text-green-700 dark:text-green-300 bg-green-100 dark:bg-green-900/30 hover:bg-green-200 dark:hover:bg-green-900/50 rounded-lg transition-colors"
                title="Import vault"
              >
                📤 Import
              </button>
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                title="Toggle dark mode"
              >
                {darkMode ? '🌙' : '🌙'}
              </button>
              <span className="text-sm text-gray-600 dark:text-gray-400">{session.user?.email}</span>
              <button
                onClick={() => signOut({ callbackUrl: '/auth/signin' })}
                className="px-4 py-2 text-sm font-medium text-white bg-red-600 hover:bg-red-700 rounded-lg transition-colors"
              >
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Password Generator Section */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 mb-8 border border-gray-200 dark:border-gray-700">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">🎲 Password Generator</h2>
          
          <div className="mb-4">
            <div className="flex items-center gap-3 mb-2">
              <input
                type="text"
                value={generatedPassword}
                readOnly
                className="flex-1 px-4 py-3 text-lg font-mono bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white"
              />
              <button
                onClick={() => copyToClipboard(generatedPassword)}
                className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium transition-colors"
              >
                📋 Copy
              </button>
              <button
                onClick={handleGeneratePassword}
                className="px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium transition-colors"
              >
                🔄 Regenerate
              </button>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600 dark:text-gray-400">Strength:</span>
              <span className={`text-sm font-semibold ${passwordStrength.color}`}>
                {passwordStrength.label}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Length: {passwordOptions.length}
              </label>
              <input
                type="range"
                min="8"
                max="32"
                value={passwordOptions.length}
                onChange={(e) => setPasswordOptions({ ...passwordOptions, length: parseInt(e.target.value) })}
                className="w-full"
              />
            </div>
            <div className="space-y-2">
              {[
                { key: 'includeUppercase', label: 'Uppercase (A-Z)' },
                { key: 'includeLowercase', label: 'Lowercase (a-z)' },
                { key: 'includeNumbers', label: 'Numbers (0-9)' },
                { key: 'includeSymbols', label: 'Symbols (!@#$...)' },
                { key: 'excludeSimilar', label: 'Exclude similar (il1Lo0O)' },
              ].map(({ key, label }) => (
                <label key={key} className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                  <input
                    type="checkbox"
                    checked={passwordOptions[key as keyof PasswordOptions] as boolean}
                    onChange={(e) => setPasswordOptions({ ...passwordOptions, [key]: e.target.checked })}
                    className="rounded"
                  />
                  {label}
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Vault Section */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">🗄️ Your Vault</h2>
            <button
              onClick={() => {
                setFormData({ title: '', username: '', password: '', url: '', notes: '' });
                setEditingItem(null);
                setShowAddModal(true);
              }}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium transition-colors"
            >
              ➕ Add Item
            </button>
          </div>

          {/* Search */}
          <div className="mb-4">
            <input
              type="text"
              placeholder="🔍 Search by title, username, or URL..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* Vault Items */}
          <div className="space-y-3">
            {filteredItems.length === 0 ? (
              <p className="text-center text-gray-500 dark:text-gray-400 py-8">
                {searchQuery ? 'No items found' : 'No vault items yet. Add your first item!'}
              </p>
            ) : (
              filteredItems.map((item) => {
                const decrypted = decryptedItems.get(item._id);
                if (!decrypted) return null;

                return (
                  <div
                    key={item._id}
                    className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                  >
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 dark:text-white">{decrypted.title}</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{decrypted.username}</p>
                        {decrypted.url && (
                          <a
                            href={decrypted.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm text-indigo-600 dark:text-indigo-400 hover:underline"
                          >
                            {decrypted.url}
                          </a>
                        )}
                        {decrypted.notes && (
                          <p className="text-sm text-gray-500 dark:text-gray-500 mt-1">{decrypted.notes}</p>
                        )}
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => copyToClipboard(decrypted.password, item._id)}
                          className="px-3 py-1 text-sm bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-200 dark:hover:bg-indigo-900/50 rounded transition-colors"
                        >
                          {copiedId === item._id ? '✓ Copied' : '📋 Copy'}
                        </button>
                        <button
                          onClick={() => handleEditItem(item._id)}
                          className="px-3 py-1 text-sm bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 rounded transition-colors"
                        >
                          ✏️ Edit
                        </button>
                        <button
                          onClick={() => handleDeleteItem(item._id)}
                          className="px-3 py-1 text-sm bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 hover:bg-red-200 dark:hover:bg-red-900/50 rounded transition-colors"
                        >
                          🗑️ Delete
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </main>

      {/* Add/Edit Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl p-6 max-w-md w-full">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              {editingItem ? 'Edit Item' : 'Add New Item'}
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Title *</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Username</label>
                <input
                  type="text"
                  value={formData.username}
                  onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Password *</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, password: generatedPassword })}
                    className="px-3 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm transition-colors"
                  >
                    Use Generated
                  </button>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">URL</label>
                <input
                  type="url"
                  value={formData.url}
                  onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Notes</label>
                <textarea
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  rows={3}
                />
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => {
                  setShowAddModal(false);
                  setEditingItem(null);
                  setFormData({ title: '', username: '', password: '', url: '', notes: '' });
                }}
                className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveItem}
                disabled={loading || !formData.title || !formData.password}
                className="flex-1 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Saving...' : 'Save'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Export Modal */}
      {showExportModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl p-6 max-w-md w-full">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">📥 Export Vault</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Export all your passwords to an encrypted JSON file. This file can only be imported back to this platform.
            </p>
            <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-900 rounded-lg p-3 mb-4">
              <p className="text-sm text-green-800 dark:text-green-300">
                🔒 <strong>Secure:</strong> Your passwords remain encrypted in the export file. Only you can decrypt them using this platform with your account.
              </p>
            </div>
            <div className="space-y-2 mb-6">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                <strong>Total items to export:</strong> {vaultItems.length}
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                <strong>Export for:</strong> {session?.user?.email}
              </p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setShowExportModal(false)}
                className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleExportVault}
                className="flex-1 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium transition-colors"
              >
                Download Export
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Import Modal */}
      {showImportModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl p-6 max-w-md w-full">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">📤 Import Vault</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Import passwords from a previously exported encrypted file. Only files exported from this platform can be imported.
            </p>
            <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-900 rounded-lg p-3 mb-4">
              <p className="text-sm text-blue-800 dark:text-blue-300">
                🔐 <strong>Secure Import:</strong> The file must be encrypted by this platform. Items will be decrypted and re-encrypted with your account.
              </p>
            </div>
            <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-900 rounded-lg p-3 mb-4">
              <p className="text-sm text-amber-800 dark:text-amber-300">
                ⚠️ <strong>Account Match:</strong> For best results, import files that were exported from the same account ({session?.user?.email}).
              </p>
            </div>
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Select encrypted vault export file
              </label>
              <input
                type="file"
                accept=".json"
                onChange={handleImportVault}
                disabled={loading}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 dark:file:bg-indigo-900/30 file:text-indigo-700 dark:file:text-indigo-300 hover:file:bg-indigo-100 dark:hover:file:bg-indigo-900/50 disabled:opacity-50"
              />
            </div>
            <button
              onClick={() => setShowImportModal(false)}
              disabled={loading}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors disabled:opacity-50"
            >
              {loading ? 'Importing...' : 'Cancel'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
