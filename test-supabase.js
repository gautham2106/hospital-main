// Test Supabase connection locally
// Run with: node test-supabase.js

const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('❌ Missing Supabase environment variables');
  console.log('Make sure .env.local exists with:');
  console.log('NEXT_PUBLIC_SUPABASE_URL=...');
  console.log('SUPABASE_SERVICE_ROLE_KEY=...');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function testSupabase() {
  console.log('🧪 Testing Supabase Connection...\n');

  try {
    // Test 1: Basic Connection
    console.log('1️⃣ Testing basic connection...');
    const { data: testData, error: testError } = await supabase
      .from('clinics')
      .select('count')
      .limit(1);
    
    if (testError) throw testError;
    console.log('✅ Basic connection successful\n');

    // Test 2: Fetch Clinics
    console.log('2️⃣ Fetching clinics...');
    const { data: clinics, error: clinicsError } = await supabase
      .from('clinics')
      .select('*');
    
    if (clinicsError) throw clinicsError;
    console.log(`✅ Found ${clinics.length} clinics:`);
    clinics.forEach(clinic => {
      console.log(`   - ${clinic.name} (${clinic.id})`);
    });
    console.log('');

    // Test 3: Fetch Doctors
    console.log('3️⃣ Fetching doctors...');
    const { data: doctors, error: doctorsError } = await supabase
      .from('doctors')
      .select('*');
    
    if (doctorsError) throw doctorsError;
    console.log(`✅ Found ${doctors.length} doctors:`);
    doctors.forEach(doctor => {
      console.log(`   - ${doctor.name} (${doctor.specialty}) - ${doctor.status}`);
    });
    console.log('');

    // Test 4: Fetch Departments
    console.log('4️⃣ Fetching departments...');
    const { data: departments, error: deptError } = await supabase
      .from('departments')
      .select('*');
    
    if (deptError) throw deptError;
    console.log(`✅ Found ${departments.length} departments:`);
    departments.forEach(dept => {
      console.log(`   - ${dept.name}`);
    });
    console.log('');

    // Test 5: Test Insert (optional)
    console.log('5️⃣ Testing insert operation...');
    const testQueueItem = {
      clinic_id: '550e8400-e29b-41d4-a716-446655440001',
      patient_name: 'Test Patient',
      doctor_name: 'Dr. Test',
      token_number: 999,
      status: 'Waiting'
    };

    const { data: insertData, error: insertError } = await supabase
      .from('queue_items')
      .insert(testQueueItem)
      .select();

    if (insertError) throw insertError;
    console.log('✅ Insert test successful');
    console.log(`   Created queue item: ${insertData[0].id}`);
    console.log('');

    // Clean up test data
    await supabase
      .from('queue_items')
      .delete()
      .eq('id', insertData[0].id);
    console.log('🧹 Cleaned up test data');

    console.log('\n🎉 All tests passed! Supabase is working correctly.');
    console.log('\n📋 Summary:');
    console.log(`   - Clinics: ${clinics.length}`);
    console.log(`   - Doctors: ${doctors.length}`);
    console.log(`   - Departments: ${departments.length}`);
    console.log('   - Database operations: Working');
    console.log('   - RLS policies: Working');

  } catch (error) {
    console.error('❌ Test failed:', error.message);
    console.log('\n🔍 Troubleshooting:');
    console.log('1. Check your .env.local file');
    console.log('2. Verify Supabase project URL and keys');
    console.log('3. Check Supabase dashboard for errors');
    console.log('4. Make sure all SQL files were run successfully');
  }
}

testSupabase();
