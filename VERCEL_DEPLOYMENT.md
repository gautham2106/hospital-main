# 🚀 Deploy CuraFlow to Vercel

## Prerequisites
- Vercel account (free at [vercel.com](https://vercel.com))
- Supabase project set up
- All SQL files executed in Supabase

## Step 1: Prepare for Deployment

### 1.1 Install Vercel CLI (Optional)
```bash
npm install -g vercel
```

### 1.2 Test Locally First
```bash
npm run build
npm start
```

## Step 2: Deploy to Vercel

### Option A: Deploy via Vercel Dashboard (Recommended)

1. **Go to**: [vercel.com](https://vercel.com) → Dashboard
2. **Click**: "New Project"
3. **Import**: Connect your GitHub repository
4. **Configure**:
   - Framework: Next.js
   - Root Directory: `hospital-main`
   - Build Command: `npm run build`
   - Output Directory: `.next`

### Option B: Deploy via CLI

1. **Login to Vercel**:
   ```bash
   vercel login
   ```

2. **Deploy**:
   ```bash
   vercel
   ```

3. **Follow prompts**:
   - Link to existing project? No
   - Project name: `curaflow-hospital`
   - Directory: `hospital-main`

## Step 3: Configure Environment Variables

### In Vercel Dashboard:
1. **Go to**: Project → Settings → Environment Variables
2. **Add these variables**:

```
NEXT_PUBLIC_SUPABASE_URL=https://albpuocchqgsgemcxdfl.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFsYnB1b2NjaHFnc2dlbWN4ZGZsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTg4NzA4MDQsImV4cCI6MjA3NDQ0NjgwNH0.30j2U_aRKvDExeiRlxbJDm5Iyb2VMmnwGPXaDn5_zXE
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFsYnB1b2NjaHFnc2dlbWN4ZGZsIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1ODg3MDgwNCwiZXhwIjoyMDc0NDQ2ODA0fQ.uSLGh14IgFYdGYBl2u-E6sW9fq-4y92TPhfLiJfPUZA
```

3. **Set for all environments**: Production, Preview, Development

## Step 4: Update Supabase Settings

### 4.1 Update Site URL
1. **Go to**: Supabase Dashboard → Authentication → Settings
2. **Update Site URL**: `https://your-project.vercel.app`
3. **Add Redirect URLs**: 
   - `https://your-project.vercel.app/auth/callback`
   - `https://your-project.vercel.app`

### 4.2 Update CORS Settings
1. **Go to**: Supabase Dashboard → Settings → API
2. **Add to CORS**: `https://your-project.vercel.app`

## Step 5: Test Deployment

### 5.1 Test Basic Connection
Visit: `https://your-project.vercel.app/test-supabase`

### 5.2 Test API Routes
Visit: `https://your-project.vercel.app/api/test-supabase`

### 5.3 Test Main App
Visit: `https://your-project.vercel.app`

## Step 6: Custom Domain (Optional)

1. **Go to**: Vercel Dashboard → Project → Settings → Domains
2. **Add domain**: `your-domain.com`
3. **Update DNS**: Point to Vercel
4. **Update Supabase**: Add new domain to CORS and Site URL

## 🔧 Troubleshooting

### Build Errors
- Check that all dependencies are in `package.json`
- Verify TypeScript compilation: `npm run typecheck`
- Check for missing environment variables

### Runtime Errors
- Verify Supabase environment variables are set
- Check Supabase logs for RLS policy issues
- Ensure all SQL files were executed

### Authentication Issues
- Update Supabase Site URL to match Vercel domain
- Check CORS settings in Supabase
- Verify redirect URLs are correct

## 📊 Monitoring

### Vercel Analytics
- Built-in performance monitoring
- Real-time analytics
- Error tracking

### Supabase Monitoring
- Database performance
- API usage
- Real-time connections

## 🚀 Production Checklist

- [ ] All SQL files executed in Supabase
- [ ] Environment variables configured
- [ ] Site URL updated in Supabase
- [ ] CORS settings configured
- [ ] Test pages working
- [ ] Main app functional
- [ ] Real-time features working
- [ ] Custom domain (if applicable)

## 💡 Benefits of Vercel Deployment

- ✅ **Automatic deployments** from Git
- ✅ **Global CDN** for fast loading
- ✅ **Serverless functions** for API routes
- ✅ **Built-in analytics** and monitoring
- ✅ **Easy custom domains**
- ✅ **Preview deployments** for testing
- ✅ **Zero configuration** for Next.js

Your CuraFlow hospital management system will be live and accessible worldwide! 🌍
