import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-4xl mx-auto px-4 py-16">
        <div className="text-center">
          <h1 className="text-6xl font-bold text-gray-900 dark:text-white mb-4">
            🔐 Password Vault
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
            Your secure, privacy-first password manager
          </p>
          <p className="text-lg text-gray-500 dark:text-gray-400 mb-12">
            Generate strong passwords and store them securely with client-side encryption
          </p>
          
          <div className="flex gap-4 justify-center mb-16">
            <Link
              href="/auth/signin"
              className="px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-semibold text-lg transition-colors shadow-lg"
            >
              Sign In
            </Link>
            <Link
              href="/auth/signup"
              className="px-8 py-4 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-900 dark:text-white border-2 border-gray-300 dark:border-gray-600 rounded-lg font-semibold text-lg transition-colors shadow-lg"
            >
              Sign Up
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mt-16">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md">
              <div className="text-4xl mb-4">🎲</div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Strong Passwords
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Generate cryptographically secure passwords with customizable options
              </p>
            </div>
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md">
              <div className="text-4xl mb-4">🔒</div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Client-Side Encryption
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Your passwords are encrypted before leaving your device
              </p>
            </div>
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md">
              <div className="text-4xl mb-4">⚡</div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Fast & Simple
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Lightning-fast interface with search, copy, and auto-clear
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
