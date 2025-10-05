# 🔐 Password Vault# 🔐 Password Vault - Secure Password Manager# 🔐 Password Vault# 🔐 Password Vault - Secure Password Manager



A secure password manager with **client-side AES-256 encryption**. Your passwords are encrypted in the browser before being stored—zero-knowledge architecture means the server never sees your plaintext passwords.



![Next.js](https://img.shields.io/badge/Next.js-15.5.4-black?style=flat&logo=next.js)A secure, full-stack password manager with client-side encryption, built with Next.js, PostgreSQL, and modern web technologies.

![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=flat&logo=typescript)

![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Neon-316192?style=flat&logo=postgresql)



---![Next.js](https://img.shields.io/badge/Next.js-15.5.4-black?style=flat&logo=next.js)A secure, full-stack password manager with client-side encryption, built with Next.js, PostgreSQL, and modern web technologies.A fast, privacy-first password manager built with Next.js 15, TypeScript, MongoDB, and client-side encryption.



## ✨ Features![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=flat&logo=typescript)



- 🔒 **Client-Side AES-256 Encryption** - Passwords encrypted in browser before storage![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Neon-316192?style=flat&logo=postgresql)

- 🎲 **Password Generator** - Customizable strong password generation

- 🌙 **Dark Mode** - Persistent theme preference![License](https://img.shields.io/badge/License-MIT-green?style=flat)

- 📥📤 **Encrypted Export/Import** - Secure vault backups

- 🔐 **Secure Auth** - bcrypt + NextAuth.js![Next.js](https://img.shields.io/badge/Next.js-15.5.4-black?style=flat&logo=next.js)## 🌟 Features

- ⚡ **Fast** - Next.js 15 with Turbopack

---

---

![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=flat&logo=typescript)

## 🔐 Encryption: Why AES-256?

## ✨ Features

We use **CryptoJS** with **AES-256** (Advanced Encryption Standard) for client-side encryption.

![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Neon-316192?style=flat&logo=postgresql)- **Strong Password Generator**: Create cryptographically secure passwords with customizable options

### How It Works

- 🔒 **End-to-End Encryption** - AES-256 encryption for all passwords

```typescript

// 1. Generate user-specific key using SHA-256- 🎲 **Password Generator** - Generate strong, customizable passwords![License](https://img.shields.io/badge/License-MIT-green?style=flat)  - Adjustable length (8-32 characters)

const key = SHA256(userEmail + clientSecret)

- 🌙 **Dark Mode** - Beautiful UI with persistent theme preference

// 2. Encrypt data in browser (AES-256)

const encrypted = AES.encrypt(passwordData, key)- 📥📤 **Encrypted Export/Import** - Backup and restore your vault securely  - Include/exclude uppercase, lowercase, numbers, and symbols



// 3. Store encrypted blob in database- 🔐 **Secure Authentication** - NextAuth.js with bcrypt password hashing

// Server never sees plaintext!

- 🗄️ **PostgreSQL Database** - Powered by Neon serverless PostgreSQL

// 4. Decrypt on retrieval (client-side only)

const decrypted = AES.decrypt(encrypted, key)- ⚡ **Fast & Modern** - Built with Next.js 15 and Turbopack

```

- 📱 **Responsive Design** - Works seamlessly on all devices---

### Why AES-256?



✅ **Zero-Knowledge**: Server never sees plaintext passwords  

✅ **Industry Standard**: NIST-approved, used by governments/enterprises  ---## ✨ Features

✅ **User-Specific Keys**: Each user's data encrypted with unique key  

✅ **Military-Grade**: 256-bit encryption (2²⁵⁶ possible keys)  



---## 🔐 Encryption & Security- 🔒 **End-to-End Encryption** - AES-256 encryption for all passwords



## 🛠️ Tech Stack- 🎲 **Password Generator** - Generate strong, customizable passwords



**Frontend**### Cryptographic Algorithm- 🌙 **Dark Mode** - Beautiful UI with persistent theme preference

- Next.js 15 (App Router)

- TypeScript- 📥📤 **Encrypted Export/Import** - Backup and restore your vault securely

- Tailwind CSS 4

- React 19This application uses **AES-256** (Advanced Encryption Standard) for encrypting password vault data.- 🔐 **Secure Authentication** - NextAuth.js with bcrypt password hashing



**Backend**- 🗄️ **PostgreSQL Database** - Powered by Neon serverless PostgreSQL

- Next.js API Routes

- PostgreSQL (Neon serverless)#### How It Works:- ⚡ **Fast & Modern** - Built with Next.js 15 and Turbopack

- Drizzle ORM

- 📱 **Responsive Design** - Works seamlessly on all devices

**Security**

- **CryptoJS** - AES-256 encryption```typescript

- **bcrypt** - Password hashing

- **NextAuth.js 5** - Authentication// 1. Key Generation (SHA-256 Hash)---

- **Rate limiting** - 100 req/15min

- **Security headers** - CSP, HSTS, X-Frame-Optionsconst encryptionKey = SHA256(userEmail + clientSecret)



---## 🔐 Encryption & Security



## 🚀 Quick Start// 2. Encryption (AES-256)



### 1. Installconst encrypted = AES.encrypt(passwordData, encryptionKey)### Cryptographic Algorithm



```bash

git clone <repo-url>

cd password-vault// 3. Decryption (AES-256)This application uses **AES-256** (Advanced Encryption Standard) for encrypting password vault data.

npm install

```const decrypted = AES.decrypt(encryptedData, encryptionKey)



### 2. Environment Variables```#### How It Works:



Create `.env.local`:



```env**Why CryptoJS with AES-256?**```typescript

DATABASE_URL=postgresql://user:pass@host/db?sslmode=require

NEXTAUTH_SECRET=<generate-with: openssl rand -base64 32>// 1. Key Generation (SHA-256 Hash)

NEXTAUTH_URL=http://localhost:3000

NEXT_PUBLIC_ENCRYPTION_SECRET=<generate-with: openssl rand -base64 32>1. **Zero-Knowledge Architecture**: The server never sees plaintext passwords. All encryption/decryption happens in the browser.const encryptionKey = SHA256(userEmail + clientSecret)

```

2. **Industry Standard**: AES-256 is a NIST-approved encryption standard used by governments and enterprises worldwide.

### 3. Database Setup

3. **User-Specific Keys**: Each user's vault items are encrypted with a key derived from their email and a client-side secret, ensuring data isolation.// 2. Encryption (AES-256)

```bash

npm run db:pushconst encrypted = AES.encrypt(passwordData, encryptionKey)

```

### Security Architecture

### 4. Run

// 3. Decryption (AES-256)

```bash

npm run dev| Layer | Technology | Purpose |const decrypted = AES.decrypt(encryptedData, encryptionKey)

# Open http://localhost:3000

```|-------|-----------|---------|```



---| **User Passwords** | bcrypt | Secure password hashing for authentication |



## 📖 How to Use| **Vault Data** | AES-256 | Client-side encryption of stored passwords |**Why CryptoJS with AES-256?**



### 1. **Sign Up/In**| **Transport** | HTTPS | Secure data transmission |

Create account → Passwords hashed with bcrypt

| **Database** | PostgreSQL | Encrypted data storage |1. **Zero-Knowledge Architecture**: The server never sees plaintext passwords. All encryption/decryption happens in the browser.

### 2. **Generate Password**

- Customize length (8-32 chars)| **Session** | JWT | Secure session management |2. **Industry Standard**: AES-256 is a NIST-approved encryption standard used by governments and enterprises worldwide.

- Toggle uppercase, lowercase, numbers, symbols

- Exclude similar characters option3. **User-Specific Keys**: Each user's vault items are encrypted with a key derived from their email and a client-side secret, ensuring data isolation.



### 3. **Store Passwords**---

- Add title, username, password, URL, notes

- **Data encrypted in browser** before saving### Security Architecture

- Only encrypted blob stored in database

## 📦 Tech Stack

### 4. **Search & Manage**

- Real-time search| Layer | Technology | Purpose |

- Copy to clipboard (auto-clears after 15s)

- Edit/delete items### Frontend|-------|-----------|---------|



### 5. **Export/Import**- **Next.js 15** - React framework with App Router| **User Passwords** | bcrypt | Secure password hashing for authentication |

- Export: Encrypted JSON backup

- Import: Restore from backup- **TypeScript** - Type-safe development| **Vault Data** | AES-256 | Client-side encryption of stored passwords |

- Files are **encrypted** and user-specific

- **Tailwind CSS 4** - Utility-first styling| **Transport** | HTTPS | Secure data transmission |

### 6. **Dark Mode**

Toggle 🌙/☀️ - preference saved in localStorage- **NextAuth.js 5** - Authentication| **Database** | PostgreSQL | Encrypted data storage |



---| **Session** | JWT | Secure session management |



## 🗄️ Database Schema### Backend



```sql- **Next.js API Routes** - Serverless API---

-- Users: Authentication

CREATE TABLE users (- **PostgreSQL** - Relational database (Neon)

  id UUID PRIMARY KEY,

  email TEXT UNIQUE NOT NULL,- **Drizzle ORM** - Type-safe database queries## 📦 Tech Stack

  password TEXT NOT NULL,  -- bcrypt hashed

  created_at TIMESTAMP

);

### Security & Encryption### Frontend

-- Vault Items: Encrypted passwords

CREATE TABLE vault_items (- **CryptoJS** - AES-256 encryption- **Next.js 15** - React framework with App Router

  id UUID PRIMARY KEY,

  user_id UUID REFERENCES users(id) ON DELETE CASCADE,- **bcrypt** - Password hashing- **TypeScript** - Type-safe development

  encrypted_data TEXT NOT NULL,  -- AES-256 encrypted JSON

  created_at TIMESTAMP,- **NextAuth.js** - Session management- **Tailwind CSS 4** - Utility-first styling

  updated_at TIMESTAMP

);- **NextAuth.js 5** - Authentication

```

---

`encrypted_data` contains:

```json### Backend

{

  "title": "encrypted",## 📋 Prerequisites- **Next.js API Routes** - Serverless API

  "username": "encrypted",

  "password": "encrypted",- **PostgreSQL** - Relational database (Neon)

  "url": "encrypted",

  "notes": "encrypted"- Node.js 20+ installed- **Drizzle ORM** - Type-safe database queries

}

```- A Neon.tech account (free tier available)



---- Git installed### Security & Encryption



## 🌐 Deploy- **CryptoJS** - AES-256 encryption



### Vercel + Neon (Recommended)---- **bcrypt** - Password hashing



1. **Database**: Create Neon project → Copy connection string- **NextAuth.js** - Session management

2. **Deploy**: Push to GitHub → Import in Vercel

3. **Env Vars**: Add in Vercel dashboard## 🚀 Quick Start

4. **Init DB**: `npm run db:push`

---

📚 Full guide: [DEPLOYMENT.md](DEPLOYMENT.md)

### 1. Clone the Repository

---

## 📋 Prerequisites

## 🔒 Security Features

```bash

| Feature | Implementation |

|---------|---------------|git clone <your-repo-url>- Node.js 20+ installed

| Encryption | AES-256 (client-side) |

| Password Hashing | bcrypt (10 rounds) |cd password-vault- A Neon.tech account (free tier available)

| Sessions | JWT with NextAuth.js |

| Rate Limiting | 100 req/15min |```- Git installed

| Headers | CSP, HSTS, X-Frame-Options |

| Transport | HTTPS in production |



---### 2. Install Dependencies### Encryption Flow



## 📜 Scripts



```bash```bash## 🚀 Getting Started

npm run dev      # Development server

npm run build    # Production buildnpm install

npm run start    # Production server

npm run db:push  # Sync database schema``````

```



---

### 3. Set Up Environment Variables┌─────────────┐### 1. Clone the Repository

## 📚 Documentation



- **[DEPLOYMENT.md](DEPLOYMENT.md)** - Vercel + Neon deployment guide

- **[PERFORMANCE.md](PERFORMANCE.md)** - Optimization detailsCreate a `.env.local` file in the root directory:│ User Login  │

- **[PRODUCTION-CHECKLIST.md](PRODUCTION-CHECKLIST.md)** - Pre-launch checklist



---

```env└──────┬──────┘```bash

<div align="center">

# PostgreSQL Database (Neon.tech)

**Made with ❤️ by Deepak**

DATABASE_URL=postgresql://user:pass@host/db?sslmode=require       │git clone <your-repo-url>

</div>



# NextAuth.js       ▼cd password-vault

NEXTAUTH_SECRET=generate-a-random-secret-here

# Generate with: openssl rand -base64 32┌──────────────────────┐```

NEXTAUTH_URL=http://localhost:3000

│ Generate User-Specific│

# Client-Side Encryption

NEXT_PUBLIC_ENCRYPTION_SECRET=another-random-secret│ Encryption Key       │### 2. Install Dependencies

# Generate with: openssl rand -base64 32

```│ (SHA-256 Hash)       │



**Generate secrets:**└──────┬───────────────┘```bash

```bash

# On macOS/Linux       │npm install

openssl rand -base64 32

       ▼```

# Or use Node.js

node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"┌──────────────────────┐

```

│ Encrypt Password Data│### 3. Set Up Environment Variables

### 4. Set Up the Database

│ (AES-256)            │

Option A - Using Drizzle Push (Recommended):

```bash└──────┬───────────────┘Create a `.env.local` file in the root directory:

npm run db:push

```       │



Option B - Manual SQL:       ▼```env

1. Go to your Neon dashboard

2. Open SQL Editor┌──────────────────────┐MONGODB_URI=mongodb://localhost:27017/password-vault

3. Run the SQL from `init.sql`

│ Store in Database    │# Or use MongoDB Atlas: mongodb+srv://username:password@cluster.mongodb.net/password-vault

### 5. Run the Development Server

│ (Encrypted Only)     │

```bash

npm run dev└──────────────────────┘NEXTAUTH_SECRET=generate-a-random-secret-key-here

```

```# Generate with: openssl rand -base64 32

Open [http://localhost:3000](http://localhost:3000) in your browser.



---

### Key Features:NEXTAUTH_URL=http://localhost:3000

## 🎯 Usage



### Create Account

1. Click "Sign Up" on the homepage- ✅ **Client-Side Encryption** - Passwords encrypted before leaving the browserNEXT_PUBLIC_ENCRYPTION_SECRET=generate-another-random-secret

2. Enter email and password (minimum 8 characters)

3. Account created with automatic login- ✅ **User-Specific Keys** - Each user has a unique encryption key# This is used for client-side encryption key derivation



### Generate Strong Passwords- ✅ **Zero-Knowledge Architecture** - Server never sees plain-text passwords```

1. Use the password generator in the dashboard

2. Customize length (8-32 characters) and character types- ✅ **AES-256 Standard** - Military-grade encryption algorithm

3. Copy generated password

4. Use in vault items or external sites- ✅ **SHA-256 Key Derivation** - Secure key generation from user credentials### 4. Start MongoDB (if running locally)



### Store Passwords

1. Click "➕ Add Item"

2. Enter title, username, password, URL, and notes---```bash

3. Click "Save" - automatically encrypted!

4. Search and manage your vault items# macOS with Homebrew



### Export/Import## 🚀 Quick Startbrew services start mongodb-community

1. **Export:** Click "📥 Export" to download encrypted backup

2. **Import:** Click "📤 Import" to restore from backup

3. Files are encrypted and platform-specific

### Prerequisites# Or run manually

### Dark Mode

- Click 🌙/☀️ icon to toggle thememongod --dbpath /path/to/your/data/directory

- Preference saved automatically

- Node.js 20+ installed```

---

- A Neon.tech account (free tier available)

## 🗄️ Database Schema

- Git installed### 5. Run the Development Server

### Users Table

```sql

CREATE TABLE users (

  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),### Installation```bash

  email TEXT UNIQUE NOT NULL,

  password TEXT NOT NULL,  -- bcrypt hashednpm run dev

  created_at TIMESTAMP DEFAULT NOW() NOT NULL

);1. **Clone the repository**```

```

   ```bash

### Vault Items Table

```sql   git clone <repository-url>Open [http://localhost:3000](http://localhost:3000) in your browser.

CREATE TABLE vault_items (

  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),   cd password-vault

  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,

  encrypted_data TEXT NOT NULL,  -- AES-256 encrypted JSON   ```## 📱 Usage Flow

  created_at TIMESTAMP DEFAULT NOW() NOT NULL,

  updated_at TIMESTAMP DEFAULT NOW() NOT NULL

);

```2. **Install dependencies**1. **Sign Up**: Create an account with email and password



**Note:** The `encrypted_data` field contains an encrypted JSON object with:   ```bash2. **Sign In**: Log in to access your vault

```typescript

{   npm install3. **Generate Password**: Use the password generator to create a strong password

  title: string,

  username: string,   ```4. **Save to Vault**: Click "Add Item" to save passwords with title, username, URL, and notes

  password: string,

  url: string,5. **Search**: Use the search bar to filter vault items

  notes: string

}3. **Set up environment variables**6. **Copy Password**: Click the copy button to copy passwords to clipboard (auto-clears after 15 seconds)

```

   7. **Edit/Delete**: Manage your vault items with edit and delete options

---

   Create a `.env.local` file in the root directory:

## 🌐 Deployment

   ```bash## 🗄️ Database Schema

### Deploy to Vercel (Recommended)

   # Database (Get from Neon.tech)

1. Push your code to GitHub

2. Import the project in [Vercel](https://vercel.com)   DATABASE_URL=postgresql://username:password@host/database?sslmode=require### User Collection

3. Add environment variables in Vercel dashboard

4. Deploy!```typescript



See [DEPLOYMENT.md](DEPLOYMENT.md) for detailed instructions.   # NextAuth Configuration{



### Database Setup with Neon   NEXTAUTH_SECRET=your-super-secret-key-here  email: String (unique, required),



1. Create account at [neon.tech](https://neon.tech)   NEXTAUTH_URL=http://localhost:3000  password: String (bcrypt hashed, required),

2. Create a new project

3. Copy the connection string  createdAt: Date

4. Add to Vercel environment variables

5. Run `npm run db:push` to initialize   # Client-Side Encryption}



---   NEXT_PUBLIC_ENCRYPTION_SECRET=your-client-encryption-secret```



## 🔒 Security Best Practices   ```



### For Users:### VaultItem Collection

- ✅ Use a strong master password

- ✅ Enable 2FA on your email account4. **Set up the database**```typescript

- ✅ Export backups regularly

- ✅ Keep export files secure   {

- ✅ Don't share your account

   Option A - Using Drizzle Push (Recommended):  userId: ObjectId (ref: User, indexed),

### For Developers:

- ✅ Never log decrypted data   ```bash  encryptedData: String (AES-256 encrypted JSON),

- ✅ Use environment variables for secrets

- ✅ Keep dependencies updated   npm run db:push  createdAt: Date,

- ✅ Implement rate limiting in production

- ✅ Use HTTPS in production   ```  updatedAt: Date



---}



## 📜 Available Scripts   Option B - Manual SQL:```



```bash   - Go to your Neon dashboard

npm run dev          # Start development server

npm run build        # Build for production   - Open SQL EditorNote: The `encryptedData` field contains an encrypted JSON object with:

npm run start        # Start production server

npm run lint         # Run ESLint   - Run the SQL from `init.sql````typescript



# Database commands{

npm run db:push      # Push schema to database

npm run db:generate  # Generate migrations5. **Run the development server**  title: string,

npm run db:studio    # Open Drizzle Studio (DB viewer)

```   ```bash  username: string,



---   npm run dev  password: string,



## 📁 Project Structure   ```  url: string,



```  notes: string

password-vault/

├── src/6. **Open your browser**}

│   ├── app/

│   │   ├── api/              # API routes   ```

│   │   │   ├── auth/         # Authentication endpoints

│   │   │   └── vault/        # Vault CRUD operations   Navigate to [http://localhost:3000](http://localhost:3000)

│   │   ├── auth/             # Auth pages (signin/signup)

│   │   ├── dashboard/        # Main dashboard## 🌐 Deployment

│   │   └── layout.tsx        # Root layout

│   ├── components/           # React components---

│   │   ├── ErrorBoundary.tsx # Error handling

│   │   └── Providers.tsx     # Session provider### Deploy to Vercel

│   └── lib/

│       ├── auth.ts           # NextAuth configuration## 🗄️ Database Setup

│       ├── db.ts             # Database connection

│       ├── encryption.ts     # AES-256 encryption logic1. Push your code to GitHub

│       ├── env.ts            # Environment validation

│       ├── passwordGenerator.ts  # Password generation### Using Neon.tech (Recommended)2. Import the project in [Vercel](https://vercel.com)

│       ├── performance.ts    # Performance monitoring

│       ├── apiErrors.ts      # API error utilities3. Add environment variables in Vercel dashboard

│       └── schema.ts         # Database schema (Drizzle)

├── DEPLOYMENT.md             # Deployment guide1. Create account at [neon.tech](https://neon.tech)4. Deploy!

├── PERFORMANCE.md            # Performance documentation

├── PRODUCTION-CHECKLIST.md   # Production checklist2. Create a new project

├── LICENSE                   # MIT License

└── package.json3. Copy the connection string### MongoDB Atlas Setup

```

4. Add to `.env.local` as `DATABASE_URL`

---

5. Run `npm run db:push`1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)

## 🔧 Development

2. Create a new cluster

### Prerequisites

```bash### Database Schema3. Create a database user

node --version  # Should be 20+

npm --version   # Should be 10+4. Whitelist your IP address (or use 0.0.0.0/0 for any IP in development)

```

```sql5. Get your connection string and add it to `.env.local`

### Local Setup

```bash-- Users Table

# Install dependencies

npm installCREATE TABLE users (## 🔐 Security Considerations



# Start development  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

npm run dev

```  email TEXT UNIQUE NOT NULL,### For Production:



### Building for Production  password TEXT NOT NULL,  -- bcrypt hashed- ✅ Use strong, randomly generated secrets for `NEXTAUTH_SECRET` and `NEXT_PUBLIC_ENCRYPTION_SECRET`

```bash

# Create production build  created_at TIMESTAMP DEFAULT NOW() NOT NULL- ✅ Use HTTPS in production (Vercel provides this automatically)

npm run build

);- ✅ Enable MongoDB authentication and use a strong database password

# Test production build locally

npm run start- ✅ Consider implementing rate limiting for API routes

```

-- Vault Items Table- ✅ Add CSRF protection (NextAuth.js includes this by default)

---

CREATE TABLE vault_items (- ✅ Consider adding 2FA for enhanced security

## 🎨 Production-Ready Features

  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),- ✅ Implement proper session management and automatic logout

### Security

✅ Rate limiting (100 req/15min)  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,- ✅ Regular security audits and dependency updates

✅ Security headers (CSP, HSTS, X-Frame-Options)

✅ Error boundary for graceful error handling  encrypted_data TEXT NOT NULL,  -- AES-256 encrypted

✅ Environment variable validation

✅ API error utilities with standardized responses  created_at TIMESTAMP DEFAULT NOW() NOT NULL,### Current Implementation:



### Performance  updated_at TIMESTAMP DEFAULT NOW() NOT NULL- Client-side AES-256 encryption

✅ Turbopack for ultra-fast builds

✅ Performance monitoring utilities);- Server never stores plaintext passwords

✅ API response caching

✅ Debounce & throttle utilities```- bcrypt password hashing for authentication

✅ Optimized database queries

- JWT-based session management

### Developer Experience

✅ TypeScript for type safety---- HTTPS recommended for production

✅ ESLint for code quality

✅ Comprehensive documentation

✅ Environment validation

✅ Error tracking utilities## 📦 Tech Stack## 📄 Project Structure



---



## 📚 Documentation### Frontend```



- **[DEPLOYMENT.md](DEPLOYMENT.md)** - Complete deployment guide (Vercel, Neon, environment setup)- **Next.js 15** - React framework with App Routerpassword-vault/

- **[PERFORMANCE.md](PERFORMANCE.md)** - Performance optimization guide and monitoring

- **[PRODUCTION-CHECKLIST.md](PRODUCTION-CHECKLIST.md)** - Comprehensive production readiness checklist- **TypeScript** - Type-safe development├── src/



---- **Tailwind CSS 4** - Utility-first styling│   ├── app/



## 🤝 Contributing- **NextAuth.js 5** - Authentication│   │   ├── api/



Contributions are welcome! Please follow these steps:│   │   │   ├── auth/



1. Fork the repository### Backend│   │   │   │   ├── [...nextauth]/route.ts    # NextAuth handler

2. Create a feature branch (`git checkout -b feature/amazing-feature`)

3. Commit your changes (`git commit -m 'Add amazing feature'`)- **Next.js API Routes** - Serverless API│   │   │   │   └── signup/route.ts           # Signup endpoint

4. Push to the branch (`git push origin feature/amazing-feature`)

5. Open a Pull Request- **PostgreSQL** - Relational database (Neon)│   │   │   └── vault/



---- **Drizzle ORM** - Type-safe database queries│   │   │       ├── route.ts                  # GET/POST vault items



## 📄 License│   │   │       └── [id]/route.ts             # PUT/DELETE specific item



This project is licensed under the MIT License - see the LICENSE file for details.### Security & Encryption│   │   ├── auth/



---- **CryptoJS** - AES-256 encryption│   │   │   ├── signin/page.tsx               # Sign in page



## 🙏 Acknowledgments- **bcrypt** - Password hashing│   │   │   └── signup/page.tsx               # Sign up page



- **CryptoJS** for AES encryption- **NextAuth.js** - Session management│   │   ├── dashboard/page.tsx                # Main dashboard

- **Neon.tech** for serverless PostgreSQL

- **Vercel** for Next.js and deployment│   │   ├── layout.tsx                        # Root layout

- **Tailwind CSS** for styling

- All open-source contributors---│   │   ├── page.tsx                          # Landing page



---│   │   └── globals.css                       # Global styles



## 📧 Contact## 📁 Project Structure│   ├── components/



**Developed by Deepak**│   │   └── Providers.tsx                     # Session provider wrapper



For questions, suggestions, or issues, please open an issue on GitHub.```│   ├── lib/



---password-vault/│   │   ├── auth.ts                           # NextAuth configuration



## 🔮 Future Enhancements├── src/│   │   ├── encryption.ts                     # Client-side encryption



- [ ] Two-Factor Authentication (2FA)│   ├── app/│   │   ├── mongodb.ts                        # Database connection

- [ ] Password strength analysis

- [ ] Browser extension│   │   ├── api/              # API routes│   │   └── passwordGenerator.ts              # Password generation logic

- [ ] Mobile app

- [ ] Shared vaults│   │   │   ├── auth/         # Authentication endpoints│   └── models/

- [ ] Password breach checking

- [ ] Biometric authentication│   │   │   └── vault/        # Vault CRUD operations│       ├── User.ts                           # User schema



---│   │   ├── auth/             # Auth pages (signin/signup)│       └── VaultItem.ts                      # Vault item schema



<div align="center">│   │   ├── dashboard/        # Main dashboard├── .env.local                                # Environment variables



**⭐ If you find this project helpful, please consider giving it a star!**│   │   └── layout.tsx        # Root layout├── package.json



Made with ❤️ by **Deepak**│   ├── components/           # React components└── README.md



</div>│   ├── lib/```


│   │   ├── auth.ts          # NextAuth configuration

│   │   ├── db.ts            # Database connection## 🎥 Demo Video

│   │   ├── encryption.ts    # AES-256 encryption logic

│   │   ├── passwordGenerator.tsCreate a 60-90 second screen recording showing:

│   │   └── schema.ts        # Database schema (Drizzle)1. Sign up and sign in

│   └── models/              # Type definitions2. Generate a strong password

├── public/                  # Static assets3. Save it to the vault

├── drizzle.config.ts       # Drizzle ORM config4. Search for items

├── init.sql                # Database initialization5. Edit an item

└── package.json6. Copy password to clipboard

```7. Delete an item

8. Show MongoDB containing only encrypted data

---

## ✅ Acceptance Criteria Met

## 🎯 Usage

- ✅ User can sign up and log in with email + password

### Create Account- ✅ Only encrypted blobs are visible in the database/network

1. Click "Sign Up" on the homepage- ✅ Password generator works instantly with all options

2. Enter email and password (minimum 8 characters)- ✅ Copy to clipboard auto-clears after 15 seconds

3. Account created with automatic login- ✅ Search/filter returns expected items

- ✅ Clean, minimal, fast UI

### Generate Strong Passwords- ✅ No secrets in logs or source code

1. Use the password generator in the dashboard

2. Customize length and character types## 🚧 Optional Enhancements (Not Implemented)

3. Copy generated password

4. Use in vault items or external sites- 2FA (TOTP)

- Tags/folders for organization

### Store Passwords- Export/import encrypted vault

1. Click "➕ Add Item"- Password strength history

2. Enter title, username, password, URL, and notes- Breach detection

3. Click "Save" - automatically encrypted!- Browser extension

4. Search and manage your vault items

## 📝 License

### Export/Import

1. **Export:** Click "📥 Export" to download encrypted backupMIT

2. **Import:** Click "📤 Import" to restore from backup

3. Files are encrypted and platform-specific## 👨‍💻 Author



### Dark ModeBuilt as an assignment submission

- Click 🌙/☀️ icon to toggle theme

- Preference saved automatically## 🔗 Links



---- Live Demo: [Your Vercel URL]

- GitHub Repo: [Your GitHub URL]

## 🔒 Security Best Practices

---

### For Users:

- ✅ Use a strong master password**Note**: This is an MVP. For production use, additional security hardening, testing, and features should be implemented.

- ✅ Enable 2FA on your email account
- ✅ Export backups regularly
- ✅ Keep export files secure
- ✅ Don't share your account

### For Developers:
- ✅ Never log decrypted data
- ✅ Use environment variables for secrets
- ✅ Keep dependencies updated
- ✅ Implement rate limiting in production
- ✅ Use HTTPS in production

---

## 📜 Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint

# Database commands
npm run db:push      # Push schema to database
npm run db:generate  # Generate migrations
npm run db:studio    # Open Drizzle Studio (DB viewer)
```

---

## 🛠️ Environment Variables

Create a `.env.local` file:

```env
# PostgreSQL Database (Neon.tech)
DATABASE_URL=postgresql://user:pass@host/db?sslmode=require

# NextAuth.js
NEXTAUTH_SECRET=generate-a-random-secret-here
NEXTAUTH_URL=http://localhost:3000

# Client-Side Encryption
NEXT_PUBLIC_ENCRYPTION_SECRET=another-random-secret
```

**Generate secrets:** Use `openssl rand -base64 32` or any random string generator.

---

## 🔧 Development

### Prerequisites
```bash
node --version  # Should be 20+
npm --version   # Should be 10+
```

### Local Setup
```bash
# Install dependencies
npm install

# Start development
npm run dev
```

### Building for Production
```bash
# Create production build
npm run build

# Test production build locally
npm run start
```

---

## 📸 Screenshots

### Dashboard - Light Mode
Clean, modern interface with password generator and vault management.

### Dashboard - Dark Mode
Easy on the eyes with persistent theme preference.

### Export/Import
Secure encrypted backups for your peace of mind.

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

## 🙏 Acknowledgments

- **CryptoJS** for AES encryption
- **Neon.tech** for serverless PostgreSQL
- **Vercel** for Next.js and deployment
- **Tailwind CSS** for styling
- All open-source contributors

---

## 📧 Contact

**Developed by Deepak**

For questions, suggestions, or issues, please open an issue on GitHub.

---

## 🔮 Future Enhancements

- [ ] Two-Factor Authentication (2FA)
- [ ] Password strength analysis
- [ ] Browser extension
- [ ] Mobile app
- [ ] Shared vaults
- [ ] Password breach checking
- [ ] Biometric authentication

---

<div align="center">

**⭐ If you find this project helpful, please consider giving it a star!**

Made with ❤️ by **Deepak**

</div>
