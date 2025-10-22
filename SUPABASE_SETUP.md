# Supabase Setup Guide for CuraFlow

## Prerequisites
- Supabase project created
- Supabase URL and API keys available

## Step 1: Environment Configuration

Create a `.env.local` file in the root directory with the following content:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://albpuocchqgsgemcxdfl.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFsYnB1b2NjaHFnc2dlbWN4ZGZsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTg4NzA4MDQsImV4cCI6MjA3NDQ0NjgwNH0.30j2U_aRKvDExeiRlxbJDm5Iyb2VMmnwGPXaDn5_zXE
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFsYnB1b2NjaHFnc2dlbWN4ZGZsIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1ODg3MDgwNCwiZXhwIjoyMDc0NDQ2ODA0fQ.uSLGh14IgFYdGYBl2u-E6sW9fq-4y92TPhfLiJfPUZA

# Application Configuration
NEXT_PUBLIC_APP_URL=http://localhost:9002
```

## Step 2: Database Setup

### Option A: Using Supabase Dashboard
1. Go to your Supabase project dashboard
2. Navigate to SQL Editor
3. Run the SQL files in this order:
   - `supabase/schema.sql` - Creates all tables and indexes
   - `supabase/rls-policies.sql` - Sets up Row Level Security
   - `supabase/auth-setup.sql` - Configures authentication and inserts default data

### Option B: Using Supabase CLI
```bash
# Install Supabase CLI
npm install -g supabase

# Initialize Supabase in your project
supabase init

# Link to your project
supabase link --project-ref albpuocchqgsgemcxdfl

# Apply migrations
supabase db push
```

## Step 3: Authentication Setup

### Configure Authentication Providers
1. Go to Authentication > Settings in Supabase Dashboard
2. Enable Email/Password authentication
3. Configure any additional providers as needed

### Create Default Users
The `auth-setup.sql` file includes default clinics and sample data. You can create users through:
1. Supabase Dashboard > Authentication > Users
2. Or programmatically using the Supabase Admin API

## Step 4: Test the Setup

### Verify Database Connection
```typescript
import { supabase } from '@/lib/supabase'

// Test connection
const { data, error } = await supabase
  .from('clinics')
  .select('*')
  .limit(1)

if (error) {
  console.error('Database connection failed:', error)
} else {
  console.log('Database connected successfully:', data)
}
```

### Test Real-time Subscriptions
```typescript
import { subscribeToQueueUpdates } from '@/lib/supabase-helpers'

// Subscribe to queue updates
const subscription = subscribeToQueueUpdates('curaflow-central', (payload) => {
  console.log('Queue updated:', payload)
})
```

## Step 5: API Migration

The API routes need to be updated to use Supabase instead of mock data. See the migration examples in the `src/lib/supabase-helpers.ts` file.

### Example Migration
```typescript
// Before (mock data)
const clinicData = getClinicData(clinicId);
const doctors = clinicData.doctors;

// After (Supabase)
const db = new SupabaseDB(clinicId);
const doctors = await db.getDoctors();
```

## Step 6: Environment Variables for Production

For production deployment, ensure these environment variables are set:

```env
NEXT_PUBLIC_SUPABASE_URL=your-production-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-production-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-production-service-role-key
NEXT_PUBLIC_APP_URL=https://your-domain.com
```

## Troubleshooting

### Common Issues
1. **RLS Policies**: Ensure Row Level Security policies are correctly set up
2. **CORS**: Configure CORS settings in Supabase Dashboard if needed
3. **Rate Limits**: Be aware of Supabase rate limits for your plan
4. **Real-time**: Ensure real-time is enabled for your tables

### Debugging
- Check Supabase Dashboard > Logs for API errors
- Use browser dev tools to inspect network requests
- Verify environment variables are loaded correctly

## Next Steps

1. Update API routes to use Supabase helpers
2. Implement proper authentication flow
3. Add real-time subscriptions to frontend
4. Test all functionality with real data
5. Deploy to production

## Security Notes

- Never expose service role key in client-side code
- Use RLS policies to ensure data isolation
- Regularly rotate API keys
- Monitor usage and set up alerts
