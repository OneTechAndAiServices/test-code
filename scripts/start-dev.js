#!/usr/bin/env node

/**
 * Healthcare Plus Development Server Startup Script
 * 
 * This script ensures the development environment is properly set up
 * before starting the Next.js development server.
 */

const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

console.log('🏥 HealthCare Plus Development Server');
console.log('====================================');
console.log('Starting development environment...\n');

// Check if required files exist
function checkRequiredFiles() {
  const requiredFiles = [
    'next.config.js',
    'package.json',
    'app/layout.js',
    'app/page.js',
    'app/api/ping/route.js'
  ];

  console.log('📋 Checking required files...');
  
  let allFilesExist = true;
  
  for (const file of requiredFiles) {
    const filePath = path.join(process.cwd(), file);
    const exists = fs.existsSync(filePath);
    const icon = exists ? '✅' : '❌';
    
    console.log(`${icon} ${file}`);
    
    if (!exists) {
      allFilesExist = false;
      console.log(`    Missing: ${filePath}`);
    }
  }
  
  console.log('');
  return allFilesExist;
}

// Check API directory structure
function checkApiStructure() {
  console.log('🔍 Checking API structure...');
  
  const apiDir = path.join(process.cwd(), 'app', 'api');
  
  if (!fs.existsSync(apiDir)) {
    console.log('❌ API directory missing');
    return { hasRoutes: false, routes: [] };
  }
  
  const criticalRoutes = ['ping', 'health', 'route.js'];
  const optionalRoutes = ['debug', 'doctors', 'test-connection'];
  let criticalCount = 0;
  let totalCount = 0;
  const foundRoutes = [];
  
  // Check critical routes
  for (const route of criticalRoutes) {
    const routePath = route === 'route.js' 
      ? path.join(apiDir, route)
      : path.join(apiDir, route, 'route.js');
    const exists = fs.existsSync(routePath);
    const icon = exists ? '✅' : '❌';
    const displayPath = route === 'route.js' ? '/api/' : `/api/${route}`;
    
    console.log(`${icon} ${displayPath} (critical)`);
    
    if (exists) {
      criticalCount++;
      foundRoutes.push(displayPath);
    }
    totalCount++;
  }
  
  // Check optional routes
  for (const route of optionalRoutes) {
    const routePath = path.join(apiDir, route, 'route.js');
    const exists = fs.existsSync(routePath);
    const icon = exists ? '✅' : '⚠️';
    
    console.log(`${icon} /api/${route} (optional)`);
    
    if (exists) {
      foundRoutes.push(`/api/${route}`);
    }
    totalCount++;
  }
  
  console.log(`📊 ${criticalCount}/${criticalRoutes.length} critical routes available`);
  console.log(`📊 ${foundRoutes.length}/${totalCount} total routes available\n`);
  
  return { 
    hasRoutes: criticalCount > 0,
    criticalCount,
    totalCount: foundRoutes.length,
    routes: foundRoutes
  };
}

// Clean Next.js cache
function cleanCache() {
  console.log('🧹 Cleaning Next.js cache...');
  
  const cacheDirectories = ['.next', 'node_modules/.cache'];
  
  for (const dir of cacheDirectories) {
    const dirPath = path.join(process.cwd(), dir);
    if (fs.existsSync(dirPath)) {
      try {
        fs.rmSync(dirPath, { recursive: true, force: true });
        console.log(`✅ Cleaned: ${dir}`);
      } catch (error) {
        console.log(`⚠️ Could not clean ${dir}: ${error.message}`);
      }
    } else {
      console.log(`ℹ️  ${dir} does not exist (nothing to clean)`);
    }
  }
  
  console.log('');
}

// Check if port is available
function checkPort(port) {
  return new Promise((resolve) => {
    const net = require('net');
    const server = net.createServer();
    
    server.listen(port, () => {
      server.once('close', () => {
        resolve(true);
      });
      server.close();
    });
    
    server.on('error', () => {
      resolve(false);
    });
  });
}

// Start Next.js development server
async function startDevServer() {
  console.log('🔌 Checking port availability...');
  const port = 3000;
  const portAvailable = await checkPort(port);
  
  if (!portAvailable) {
    console.log(`⚠️ Port ${port} is already in use`);
    console.log('Either another Next.js server is running, or another service is using this port.');
    console.log(`Try: lsof -ti:${port} | xargs kill -9`);
    console.log('Or use a different port: PORT=3001 npm run dev\n');
  } else {
    console.log(`✅ Port ${port} is available\n`);
  }
  
  console.log('🚀 Starting Next.js development server...');
  console.log('This may take a moment for the first start...');
  console.log('Watch for "Ready" message and any error output...\n');
  
  const devProcess = spawn('npm', ['run', 'dev'], {
    stdio: 'inherit',
    shell: true
  });

  devProcess.on('error', (error) => {
    console.error('❌ Failed to start development server:', error.message);
    process.exit(1);
  });

  devProcess.on('close', (code) => {
    if (code !== 0) {
      console.error(`❌ Development server exited with code ${code}`);
      process.exit(code);
    }
  });

  // Handle process termination
  process.on('SIGINT', () => {
    console.log('\n\n⏹️ Shutting down development server...');
    devProcess.kill('SIGINT');
  });

  process.on('SIGTERM', () => {
    console.log('\n\n⏹️ Shutting down development server...');
    devProcess.kill('SIGTERM');
  });
}

// Main startup function
async function main() {
  try {
    // Check if all required files exist
    const filesOk = checkRequiredFiles();
    
    if (!filesOk) {
      console.log('❌ Some required files are missing.');
      console.log('Please ensure you have a complete Next.js project setup.');
      console.log('\n🔧 Quick fixes:');
      console.log('1. Make sure you are in the project root directory');
      console.log('2. Run: npm install (to ensure all dependencies are installed)');
      console.log('3. Check that /app/layout.js and /app/page.js exist');
      console.log('4. Verify /app/api/ping/route.js exists\n');
      process.exit(1);
    }
    
    // Check API structure
    const apiInfo = checkApiStructure();
    
    if (!apiInfo.hasRoutes) {
      console.log('❌ No critical API routes found!');
      console.log('The server will start but API endpoints will not work.');
      console.log('\n🔧 To fix this:');
      console.log('1. Ensure /app/api/ping/route.js exists');
      console.log('2. Ensure /app/api/route.js exists');
      console.log('3. Check that route files export GET functions\n');
    } else {
      console.log(`✅ Found ${apiInfo.criticalCount} critical API routes`);
    }
    
    // Clean cache for fresh start if requested
    if (process.argv.includes('--clean')) {
      cleanCache();
    }
    
    // Start the development server
    await startDevServer();
    
  } catch (error) {
    console.error('💥 Startup failed:', error.message);
    process.exit(1);
  }
}

// Handle command line arguments
if (process.argv.includes('--help') || process.argv.includes('-h')) {
  console.log('Usage: node scripts/start-dev.js [options]');
  console.log('');
  console.log('Options:');
  console.log('  --clean    Clean Next.js cache before starting');
  console.log('  --help     Show this help message');
  console.log('');
  console.log('Examples:');
  console.log('  node scripts/start-dev.js          # Normal start');
  console.log('  node scripts/start-dev.js --clean  # Clean start');
  process.exit(0);
}

// Run the startup process
main();