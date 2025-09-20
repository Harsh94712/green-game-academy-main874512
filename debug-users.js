#!/usr/bin/env node

/**
 * Debug script to check registered users
 */

console.log('🔍 Checking registered users...\n');

// Simulate localStorage for Node.js
const localStorage = {
  data: {},
  getItem: function(key) {
    return this.data[key] || null;
  },
  setItem: function(key, value) {
    this.data[key] = value;
  },
  removeItem: function(key) {
    delete this.data[key];
  }
};

// Make localStorage available globally
global.localStorage = localStorage;

// Mock user data for testing
const mockUsers = [
  {
    id: '1',
    email: 'test@example.com',
    name: 'Test User',
    passwordHash: 'hashed_password',
    createdAt: Date.now()
  },
  {
    id: '2', 
    email: 'user@greenverse.com',
    name: 'Green User',
    passwordHash: 'hashed_password',
    createdAt: Date.now()
  }
];

// Store mock users
localStorage.setItem('userDatabase', JSON.stringify(mockUsers));

console.log('📝 Mock users created:');
mockUsers.forEach(user => {
  console.log(`   ✅ ${user.email} (${user.name})`);
});

console.log('\n🔧 To test forgot password:');
console.log('1. Start the app: npm start');
console.log('2. Go to login page');
console.log('3. Click "Forgot Password?"');
console.log('4. Try these emails:');
mockUsers.forEach(user => {
  console.log(`   - ${user.email}`);
});

console.log('\n💡 If you created a different account:');
console.log('1. Register with your email first');
console.log('2. Then try forgot password with the same email');
console.log('3. Make sure to use the exact same email address');