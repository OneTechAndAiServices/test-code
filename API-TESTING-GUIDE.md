# HealthCare Plus API Testing Guide

## 🚨 Fixing "Process is Not Defined" Errors

If you're still seeing `process is not defined` errors, follow this step-by-step guide.

### Step 1: Verify Server is Running

First, make sure the Next.js development server is running:

```bash
npm run dev
```

Wait for the "Ready" message before proceeding.

### Step 2: Test Ultra-Simple Endpoint

Test our simplest possible API route:

```bash
# Using npm script
npm run test:simple

# Or using curl directly
curl http://localhost:3000/api/simple
```

**Expected response:**
```json
{
  "message": "Simple API route working",
  "timestamp": "2024-01-01T12:00:00.000Z"
}
```

### Step 3: Test All Minimal Routes

Run our comprehensive minimal test:

```bash
npm run test:minimal
```

This tests:
- `/api/simple` - Ultra-simple route
- `/api/ping` - Basic connectivity 
- `/api/health` - Health check
- `/api` - API root

### Step 4: If Tests Still Fail

If you're still getting errors, try these solutions:

#### Solution A: Complete Server Restart

```bash
# Stop the server (Ctrl+C in terminal)
# Then restart:
npm run dev
```

#### Solution B: Clear Next.js Cache

```bash
# Stop server first
rm -rf .next
rm -rf node_modules/.cache
npm run dev
```

#### Solution C: Check File Structure

Verify these files exist and have the correct runtime config:

```bash
# Check if files exist
ls -la app/api/simple/route.js
ls -la app/api/ping/route.js
ls -la app/api/health/route.js

# Check if they have runtime config
grep -n "runtime.*nodejs" app/api/*/route.js
```

#### Solution D: Manual Route Verification

Test each route individually in your browser:

1. Open: http://localhost:3000/api/simple
2. Open: http://localhost:3000/api/ping
3. Open: http://localhost:3000/api/health

You should see JSON responses, not error pages.

### Step 5: Fix Remaining Routes

If the minimal routes work, run the automated fix for all routes:

```bash
npm run fix:api-runtime
```

This will automatically add Node.js runtime configuration to any routes that don't have it.

### Step 6: Test Authentication Routes

Once basic routes work, test auth routes:

```bash
npm run test:auth
```

### Debugging Commands

Use these commands for debugging:

```bash
# Test specific endpoints
npm run api:ping
npm run api:health  
npm run api:debug

# Run comprehensive diagnostics
npm run diagnose:process

# Verify server configuration
npm run verify:server

# Test minimal routes
npm run test:minimal
```

### Manual Testing

You can also test manually:

```bash
# Test simple endpoint
curl http://localhost:3000/api/simple

# Test ping endpoint
curl http://localhost:3000/api/ping

# Test health endpoint
curl http://localhost:3000/api/health

# Test API root
curl http://localhost:3000/api

# Test auth login (with body)
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123","role":"admin"}'
```

### Common Issues and Solutions

#### Issue: All routes return 404
**Solution:** Server may not be running or on wrong port
```bash
# Check if server is running
curl http://localhost:3000
# If this fails, start the server: npm run dev
```

#### Issue: Routes return HTML instead of JSON
**Solution:** Next.js may not be recognizing API routes
```bash
# Check file structure
ls -la app/api/ping/route.js
# File should exist and export GET function
```

#### Issue: "Process is not defined" persists
**Solution:** Runtime configuration not working
```bash
# Verify runtime config exists
grep "runtime.*nodejs" app/api/ping/route.js
# Should show: export const runtime = 'nodejs';
```

#### Issue: Middleware interference
**Solution:** Temporarily disable middleware
```bash
mv middleware.js middleware.js.disabled
# Restart server: npm run dev
# Test again: npm run test:minimal
```

### Emergency Fallback

If nothing works, create a completely fresh API structure:

```bash
# Backup current API directory
mv app/api app/api.backup

# Create minimal API structure
mkdir -p app/api/test
cat > app/api/test/route.js << 'EOF'
import { NextResponse } from 'next/server';

export const runtime = 'nodejs';

export async function GET() {
  return NextResponse.json({ 
    message: 'Emergency test route working',
    timestamp: new Date().toISOString()
  });
}
EOF

# Test the emergency route
curl http://localhost:3000/api/test
```

If this works, gradually copy back your routes one by one.

### Success Indicators

You know the fixes are working when:

✅ `curl http://localhost:3000/api/simple` returns JSON (not HTML)  
✅ `npm run test:minimal` shows all tests passing  
✅ No "process is not defined" errors in console  
✅ Browser shows JSON when visiting `http://localhost:3000/api/ping`

### Getting Help

If you're still having issues:

1. **Check Next.js console output** for any error messages
2. **Run the diagnostics**: `npm run diagnose:process`
3. **Share the output** of the diagnostic script
4. **Include your Node.js version**: `node --version`
5. **Include your Next.js version**: `npm list next`