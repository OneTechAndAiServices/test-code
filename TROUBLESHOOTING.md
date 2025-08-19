# HealthCare Plus - API Troubleshooting Guide

## 🚨 API Endpoints Returning 404 Errors

If you're seeing errors like "API_ENDPOINT_NOT_FOUND" for routes like `/api/health`, `/api/doctors`, etc., follow this troubleshooting guide.

### Quick Diagnosis

Run our verification script to quickly identify the issue:

```bash
npm run verify:server
```

Or manually:

```bash
node scripts/verify-server.js
```

### Common Issues and Solutions

#### 1. 🔍 Next.js Development Server Not Running

**Symptoms:**
- All API endpoints return connection errors
- Cannot access http://localhost:3000

**Solution:**
```bash
# Start the development server
npm run dev

# Or use our enhanced startup script
node scripts/start-dev.js
```

#### 2. 📁 API Routes Not Found Despite Existing Files

**Symptoms:**
- Files exist in `/app/api/` but return 404
- Server is running but no API endpoints work

**Solution:**

1. **Check file structure:**
   ```
   app/
   ├── api/
   │   ├── route.js          # /api/
   │   ├── ping/
   │   │   └── route.js      # /api/ping
   │   ├── health/
   │   │   └── route.js      # /api/health
   │   └── doctors/
   │       └── route.js      # /api/doctors
   ```

2. **Verify route.js files export functions:**
   ```javascript
   // app/api/ping/route.js
   import { NextResponse } from 'next/server';

   export async function GET() {
     return NextResponse.json({ message: 'Pong!' });
   }
   ```

3. **Restart the development server:**
   ```bash
   # Stop the server (Ctrl+C) and restart
   npm run dev
   ```

#### 3. 🔄 Next.js App Router Configuration Issues

**Symptoms:**
- API routes work intermittently
- Some routes work, others don't

**Solution:**

1. **Check app/page.js exists and is correct:**
   ```javascript
   // app/page.js
   'use client';
   import App from '../components/App';
   
   export default function RootPage() {
     return <App />;
   }
   ```

2. **Verify app/layout.js is correct:**
   ```javascript
   // app/layout.js
   import '../styles/globals.css';
   
   export default function RootLayout({ children }) {
     return (
       <html lang="en">
         <body>{children}</body>
       </html>
     );
   }
   ```

3. **Remove conflicting files:**
   - Delete or rename root `/App.tsx` if it exists
   - Only use `/app/page.js` as the main entry point

#### 4. ⚙️ Middleware Interference

**Symptoms:**
- API routes return 404 but files exist
- Middleware logs show requests but routes don't execute

**Solution:**

1. **Simplify middleware.js:**
   ```javascript
   // middleware.js
   import { NextResponse } from 'next/server';

   export function middleware(request) {
     // Only handle API routes
     if (request.nextUrl.pathname.startsWith('/api/')) {
       console.log(`API: ${request.method} ${request.nextUrl.pathname}`);
       return NextResponse.next();
     }
     return NextResponse.next();
   }

   export const config = {
     matcher: ['/api/:path*'],
   };
   ```

2. **Or temporarily disable middleware:**
   ```bash
   # Rename middleware.js to disable it
   mv middleware.js middleware.js.disabled
   ```

#### 5. 🔧 Next.js Configuration Issues

**Symptoms:**
- Build errors or routing conflicts
- API routes not being recognized

**Solution:**

1. **Simplify next.config.js:**
   ```javascript
   /** @type {import('next').NextConfig} */
   const nextConfig = {
     // Minimal configuration
   };
   module.exports = nextConfig;
   ```

2. **Clear Next.js cache:**
   ```bash
   rm -rf .next
   npm run dev
   ```

#### 6. 🧹 Cache and Build Issues

**Symptoms:**
- Changes to API routes not taking effect
- Outdated responses

**Solution:**

1. **Clean everything:**
   ```bash
   # Clean cache and restart
   node scripts/start-dev.js --clean
   ```

2. **Manual clean:**
   ```bash
   rm -rf .next
   rm -rf node_modules/.cache
   npm run dev
   ```

### Step-by-Step Debugging Process

1. **Verify server is running:**
   ```bash
   curl http://localhost:3000
   ```

2. **Test basic API endpoint:**
   ```bash
   curl http://localhost:3000/api/ping
   ```

3. **Check file exists:**
   ```bash
   ls -la app/api/ping/route.js
   ```

4. **Verify file content:**
   ```bash
   cat app/api/ping/route.js
   ```

5. **Check Next.js logs:**
   - Look for errors in the terminal where `npm run dev` is running
   - Look for build errors or warnings

6. **Test in browser:**
   - Open http://localhost:3000/api/ping in browser
   - Check browser developer console for errors

### Testing Commands

Use these commands to test your API:

```bash
# Test critical endpoints
npm run api:ping
npm run api:health
npm run check-api

# Run comprehensive tests
npm run api:test:endpoints
npm run verify:server

# Debug mode
npm run troubleshoot
```

### Manual Testing

```bash
# Test each endpoint manually
curl http://localhost:3000/api/ping
curl http://localhost:3000/api/health  
curl http://localhost:3000/api/
curl http://localhost:3000/api/doctors
```

### Common File Issues

#### Missing Export Functions
```javascript
// ❌ Wrong - no export
function GET() {
  return NextResponse.json({ message: 'Hello' });
}

// ✅ Correct - exported function
export async function GET() {
  return NextResponse.json({ message: 'Hello' });
}
```

#### Wrong File Location
```
❌ Wrong:
app/
├── api/
│   └── ping.js          # Should be in ping/route.js

✅ Correct:
app/
├── api/
│   └── ping/
│       └── route.js
```

#### Syntax Errors
```javascript
// ❌ Wrong - missing import
export async function GET() {
  return NextResponse.json({ message: 'Hello' });
}

// ✅ Correct - with import
import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({ message: 'Hello' });
}
```

### If Nothing Works

1. **Create a minimal test API route:**
   ```bash
   mkdir -p app/api/test
   cat > app/api/test/route.js << 'EOF'
   import { NextResponse } from 'next/server';
   
   export async function GET() {
     return NextResponse.json({ 
       success: true, 
       message: 'Test API working!',
       timestamp: new Date().toISOString()
     });
   }
   EOF
   ```

2. **Test the minimal route:**
   ```bash
   curl http://localhost:3000/api/test
   ```

3. **If even this doesn't work:**
   - Check if you're in the right directory (`ls` should show `package.json`)
   - Verify Next.js is installed (`npm list next`)
   - Try a completely fresh start:
     ```bash
     npm install
     rm -rf .next
     npm run dev
     ```

4. **Check for port conflicts:**
   ```bash
   lsof -i :3000
   # If something is using port 3000, kill it or use different port
   PORT=3001 npm run dev
   ```

### Getting Help

If you're still experiencing issues:

1. **Check the logs:** Look at the terminal output where `npm run dev` is running
2. **Run diagnostics:** Use `npm run verify:server` and share the output
3. **Provide details:** Include your operating system, Node.js version, and exact error messages

### Prevention

To prevent these issues in the future:

1. **Always use our startup script:** `node scripts/start-dev.js`
2. **Test after changes:** Run `npm run api:ping` after making API changes
3. **Keep clean:** Regularly clean cache with `--clean` flag
4. **Follow structure:** Always put API routes in `/app/api/[route]/route.js`