#!/usr/bin/env node

/**
 * PitchCraft Setup Script
 * Automatically checks dependencies and guides through setup
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('\n🚀 PitchCraft Setup Script\n');
console.log('=' .repeat(50));

// Check if .env exists
const envPath = path.join(__dirname, '.env');
const envExamplePath = path.join(__dirname, '.env.example');

if (!fs.existsSync(envPath)) {
  console.log('\n⚠️  .env file not found!');
  console.log('\n📝 Creating .env file from template...');
  
  if (fs.existsSync(envExamplePath)) {
    fs.copyFileSync(envExamplePath, envPath);
    console.log('✅ .env file created successfully!');
    console.log('\n⚠️  IMPORTANT: Please edit .env file with your credentials:');
    console.log('   1. Firebase configuration');
    console.log('   2. Gemini API key');
  } else {
    console.log('❌ .env.example not found!');
    console.log('   Creating basic .env file...');
    
    const envContent = `# Firebase Configuration
VITE_FIREBASE_API_KEY=your_firebase_api_key_here
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id

# Gemini API
VITE_GEMINI_API_KEY=your_gemini_api_key_here
`;
    
    fs.writeFileSync(envPath, envContent);
    console.log('✅ Basic .env file created!');
  }
} else {
  console.log('\n✅ .env file already exists');
}

// Check Node.js version
console.log('\n🔍 Checking Node.js version...');
try {
  const nodeVersion = process.version;
  console.log(`✅ Node.js ${nodeVersion} detected`);
  
  const majorVersion = parseInt(nodeVersion.split('.')[0].replace('v', ''));
  if (majorVersion < 16) {
    console.log('⚠️  Warning: Node.js 16+ recommended');
  }
} catch (error) {
  console.log('❌ Error checking Node.js version');
}

// Check if node_modules exists
console.log('\n🔍 Checking dependencies...');
const nodeModulesPath = path.join(__dirname, 'node_modules');

if (!fs.existsSync(nodeModulesPath)) {
  console.log('⚠️  Dependencies not installed!');
  console.log('\n📦 Installing dependencies...');
  console.log('   This may take a few minutes...\n');
  
  try {
    execSync('npm install', { stdio: 'inherit' });
    console.log('\n✅ Dependencies installed successfully!');
  } catch (error) {
    console.log('\n❌ Error installing dependencies');
    console.log('   Please run: npm install');
    process.exit(1);
  }
} else {
  console.log('✅ Dependencies already installed');
}

// Final instructions
console.log('\n' + '='.repeat(50));
console.log('\n🎉 Setup Complete!\n');
console.log('📚 Next Steps:');
console.log('');
console.log('1. Edit .env file with your credentials');
console.log('   - Firebase: https://console.firebase.google.com/');
console.log('   - Gemini: https://makersuite.google.com/app/apikey');
console.log('');
console.log('2. Start development server:');
console.log('   npm run dev');
console.log('');
console.log('3. Open browser:');
console.log('   http://localhost:3000');
console.log('');
console.log('📖 Documentation:');
console.log('   - README.md - Main documentation');
console.log('   - QUICK_START.md - Quick start guide');
console.log('   - SETUP_GUIDE.md - Detailed setup');
console.log('');
console.log('='.repeat(50));
console.log('\n✨ Happy Coding!\n');

