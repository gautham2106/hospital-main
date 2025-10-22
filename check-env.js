// Quick environment check
// Run with: node check-env.js

require('dotenv').config({ path: '.env.local' });

console.log('🔍 Checking Supabase Environment Variables...\n');

const requiredVars = [
  'NEXT_PUBLIC_SUPABASE_URL',
  'NEXT_PUBLIC_SUPABASE_ANON_KEY', 
  'SUPABASE_SERVICE_ROLE_KEY'
];

let allPresent = true;

requiredVars.forEach(varName => {
  const value = process.env[varName];
  if (value) {
    console.log(`✅ ${varName}: ${value.substring(0, 20)}...`);
  } else {
    console.log(`❌ ${varName}: Missing`);
    allPresent = false;
  }
});

console.log('\n' + (allPresent ? '🎉 All environment variables are set!' : '⚠️  Some environment variables are missing'));

if (!allPresent) {
  console.log('\n📝 Create a .env.local file with:');
  console.log('NEXT_PUBLIC_SUPABASE_URL=https://albpuocchqgsgemcxdfl.supabase.co');
  console.log('NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...');
  console.log('SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...');
}
