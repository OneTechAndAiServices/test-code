#!/usr/bin/env node

/**
 * Next.js Server Verification Script
 * 
 * This script verifies that the Next.js development server is running
 * and API routes are accessible.
 */

const http = require('http');
const path = require('path');
const fs = require('fs');

const PORT = process.env.PORT || 3000;
const HOST = process.env.HOST || 'localhost';
const BASE_URL = `http://${HOST}:${PORT}`;

console.log('🔍 Next.js Server Verification');
console.log('==============================');
console.log(`Server URL: ${BASE_URL}`);
console.log(`Check Time: ${new Date().toISOString()}\n`);

// Test if server is running by checking the main page
async function testServerRunning() {
  return new Promise((resolve) => {
    const req = http.get(BASE_URL, (res) => {
      console.log(`✅ Server is running on ${BASE_URL}`);
      console.log(`   Status: ${res.statusCode} ${res.statusMessage}`);
      resolve(true);
    });

    req.on('error', (error) => {
      console.log(`❌ Server is not running on ${BASE_URL}`);
      console.log(`   Error: ${error.message}`);
      console.log('\n💡 To start the server, run: npm run dev\n');
      resolve(false);
    });

    req.setTimeout(5000, () => {
      req.destroy();
      console.log(`❌ Server timeout on ${BASE_URL}`);
      console.log('   Server may be starting up or overloaded');
      resolve(false);
    });
  });
}

// Test specific API endpoint
async function testApiEndpoint(endpoint) {
  return new Promise((resolve) => {
    const url = `${BASE_URL}/api${endpoint}`;
    
    const req = http.get(url, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        const status = res.statusCode;
        const icon = status === 200 ? '✅' : status === 404 ? '❌' : '⚠️';
        console.log(`${icon} GET /api${endpoint} - ${status} ${res.statusMessage}`);
        
        if (status === 200) {
          try {
            const json = JSON.parse(data);
            if (json.message) {
              console.log(`    Message: ${json.message}`);
            }
          } catch (e) {
            console.log(`    Data: ${data.substring(0, 100)}${data.length > 100 ? '...' : ''}`);
          }
        } else if (status === 404) {
          console.log(`    🔍 Route not found - check /app/api${endpoint}/route.js exists`);
        }
        
        resolve(status === 200);
      });
    });

    req.on('error', (error) => {
      console.log(`❌ GET /api${endpoint} - Error: ${error.message}`);
      resolve(false);
    });

    req.setTimeout(10000, () => {
      req.destroy();
      console.log(`❌ GET /api${endpoint} - Timeout (10s)`);
      resolve(false);
    });
  });
}

// Check if API directory exists and has routes
function checkApiDirectory() {
  const apiDir = path.join(process.cwd(), 'app', 'api');
  
  if (!fs.existsSync(apiDir)) {
    console.log(`❌ API directory not found: ${apiDir}`);
    return { exists: false, routes: [] };
  }
  
  console.log(`✅ API directory exists: ${apiDir}`);
  
  // Count route files
  const findRoutes = (dir, routes = []) => {
    try {
      const items = fs.readdirSync(dir);
      
      for (const item of items) {
        const itemPath = path.join(dir, item);
        const stat = fs.statSync(itemPath);
        
        if (stat.isDirectory()) {
          findRoutes(itemPath, routes);
        } else if (item === 'route.js') {
          const relativePath = path.relative(apiDir, dir);
          routes.push(relativePath === '' ? '/' : `/${relativePath}`);
        }
      }
    } catch (error) {
      console.log(`⚠️ Error reading directory ${dir}: ${error.message}`);
    }
    
    return routes;
  };
  
  const routes = findRoutes(apiDir);
  console.log(`📁 Found ${routes.length} API routes:`);
  routes.forEach(route => console.log(`   • ${route}`));
  
  return { exists: true, routes };
}

// Check Next.js configuration
function checkNextConfig() {
  const configFiles = ['next.config.js', 'next.config.mjs'];
  let configFound = false;
  
  for (const configFile of configFiles) {
    const configPath = path.join(process.cwd(), configFile);
    if (fs.existsSync(configPath)) {
      console.log(`✅ Next.js config found: ${configFile}`);
      configFound = true;
      break;
    }
  }
  
  if (!configFound) {
    console.log(`⚠️ No Next.js config file found`);
  }
  
  // Check package.json
  const packagePath = path.join(process.cwd(), 'package.json');
  if (fs.existsSync(packagePath)) {
    try {
      const packageJson = JSON.parse(fs.readFileSync(packagePath, 'utf8'));
      const nextVersion = packageJson.dependencies?.next || packageJson.devDependencies?.next;
      if (nextVersion) {
        console.log(`✅ Next.js version: ${nextVersion}`);
      }
      
      const scripts = packageJson.scripts || {};
      if (scripts.dev) {
        console.log(`✅ Dev script: ${scripts.dev}`);
      }
    } catch (error) {
      console.log(`⚠️ Error reading package.json: ${error.message}`);
    }
  }
}

// Main verification function
async function runVerification() {
  console.log('1️⃣ Checking Next.js configuration...');
  checkNextConfig();
  console.log('');
  
  console.log('2️⃣ Checking API directory structure...');
  const apiInfo = checkApiDirectory();
  console.log('');
  
  console.log('3️⃣ Testing server connectivity...');
  const serverRunning = await testServerRunning();
  console.log('');
  
  if (!serverRunning) {
    console.log('🚨 CRITICAL: Server is not running!');
    console.log('\n🔧 Start the server with one of these commands:');
    console.log('   npm run dev');
    console.log('   yarn dev');
    console.log('   pnpm dev');
    console.log('\nThen run this script again to test API endpoints.');
    process.exit(1);
  }
  
  console.log('4️⃣ Testing API endpoints...');
  // Test the most critical endpoints first
  const criticalEndpoints = ['/ping', '/', '/health'];
  const otherEndpoints = ['/debug', '/test-connection', '/doctors'];
  
  const results = [];
  
  // Test critical endpoints first
  console.log('   Testing critical endpoints...');
  for (const endpoint of criticalEndpoints) {
    const success = await testApiEndpoint(endpoint);
    results.push({ endpoint, success, critical: true });
    
    // Short pause between requests
    await new Promise(resolve => setTimeout(resolve, 100));
  }
  
  console.log('   Testing other endpoints...');
  for (const endpoint of otherEndpoints) {
    const success = await testApiEndpoint(endpoint);
    results.push({ endpoint, success, critical: false });
    
    // Short pause between requests
    await new Promise(resolve => setTimeout(resolve, 100));
  }
  
  console.log('');
  console.log('📊 Verification Summary:');
  console.log('========================');
  
  const successfulEndpoints = results.filter(r => r.success).length;
  const totalEndpoints = results.length;
  const criticalWorking = results.filter(r => r.critical && r.success).length;
  const totalCritical = results.filter(r => r.critical).length;
  
  console.log(`Server Status: ${serverRunning ? '✅ Running' : '❌ Not Running'}`);
  console.log(`API Directory: ${apiInfo.exists ? '✅ Found' : '❌ Missing'}`);
  console.log(`API Routes Found: ${apiInfo.routes.length}`);
  console.log(`Critical Endpoints: ${criticalWorking}/${totalCritical} working`);
  console.log(`Total Endpoints: ${successfulEndpoints}/${totalEndpoints} working`);
  
  if (criticalWorking === 0) {
    console.log('\n🚨 CRITICAL ISSUE: No API endpoints are working!');
    console.log('\n🔧 Troubleshooting Steps:');
    console.log('1. Check Next.js server console for errors');
    console.log('2. Verify /app/api/ directory structure is correct');
    console.log('3. Ensure route.js files export GET functions');
    console.log('4. Check middleware.js is not blocking requests');
    console.log('5. Try accessing http://localhost:3000/api/ping directly in browser');
    console.log('6. Restart the development server completely');
  } else if (criticalWorking < totalCritical) {
    console.log('\n⚠️ Some critical endpoints are not working:');
    results.filter(r => r.critical && !r.success).forEach(result => {
      console.log(`   • ${result.endpoint} - Check /app/api${result.endpoint}/route.js`);
    });
  } else {
    console.log('\n✅ Critical API endpoints are working!');
  }
  
  if (successfulEndpoints < totalEndpoints) {
    console.log('\n📝 Non-critical endpoints with issues:');
    results.filter(r => !r.critical && !r.success).forEach(result => {
      console.log(`   • ${result.endpoint} - Check /app/api${result.endpoint}/route.js`);
    });
  }
  
  console.log('\n🏁 Verification completed!');
  
  // Exit with appropriate code
  const exitCode = criticalWorking > 0 ? 0 : 1;
  process.exit(exitCode);
}

// Handle process signals
process.on('SIGINT', () => {
  console.log('\n\n⏹️ Verification interrupted by user');
  process.exit(130);
});

// Run verification
runVerification().catch(error => {
  console.error('💥 Verification failed:', error);
  process.exit(1);
});