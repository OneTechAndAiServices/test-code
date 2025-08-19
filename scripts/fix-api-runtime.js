#!/usr/bin/env node

/**
 * Fix API Runtime Configuration Script
 * 
 * This script automatically adds Node.js runtime configuration
 * to all API route files that don't have it yet.
 */

const fs = require('fs');
const path = require('path');

const API_DIR = path.join(process.cwd(), 'app', 'api');

console.log('🔧 Fixing API Runtime Configuration');
console.log('===================================');
console.log(`API Directory: ${API_DIR}\n`);

// Find all route.js files in the API directory
function findRouteFiles(dir, files = []) {
  try {
    const items = fs.readdirSync(dir);
    
    for (const item of items) {
      const fullPath = path.join(dir, item);
      const stat = fs.statSync(fullPath);
      
      if (stat.isDirectory()) {
        findRouteFiles(fullPath, files);
      } else if (item === 'route.js') {
        files.push(fullPath);
      }
    }
  } catch (error) {
    console.error(`Error reading directory ${dir}:`, error.message);
  }
  
  return files;
}

// Check if file already has runtime configuration
function hasRuntimeConfig(filePath) {
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    return content.includes('export const runtime') || content.includes('export const config');
  } catch (error) {
    return false;
  }
}

// Add runtime configuration to file
function addRuntimeConfig(filePath) {
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    const lines = content.split('\n');
    
    // Find the first import line
    let insertIndex = 0;
    for (let i = 0; i < lines.length; i++) {
      if (lines[i].startsWith('import ')) {
        insertIndex = i + 1;
        break;
      }
    }
    
    // If no imports found, insert at the beginning
    if (insertIndex === 0) {
      for (let i = 0; i < lines.length; i++) {
        if (lines[i].trim() !== '' && !lines[i].startsWith('//') && !lines[i].startsWith('/*')) {
          insertIndex = i;
          break;
        }
      }
    }
    
    // Insert runtime configuration
    lines.splice(insertIndex, 0, '');
    lines.splice(insertIndex + 1, 0, '// Force Node.js runtime');
    lines.splice(insertIndex + 2, 0, 'export const runtime = \'nodejs\';');
    
    // Write back to file
    fs.writeFileSync(filePath, lines.join('\n'));
    
    return true;
  } catch (error) {
    console.error(`Error updating file ${filePath}:`, error.message);
    return false;
  }
}

// Main function
async function main() {
  if (!fs.existsSync(API_DIR)) {
    console.log('❌ API directory not found:', API_DIR);
    process.exit(1);
  }

  console.log('🔍 Finding all API route files...');
  const routeFiles = findRouteFiles(API_DIR);
  
  console.log(`📁 Found ${routeFiles.length} route files:`);
  routeFiles.forEach(file => {
    const relativePath = path.relative(process.cwd(), file);
    console.log(`   • ${relativePath}`);
  });
  
  console.log('\n🔧 Checking runtime configurations...');
  
  const filesToFix = [];
  const alreadyFixed = [];
  
  for (const file of routeFiles) {
    const relativePath = path.relative(process.cwd(), file);
    const hasRuntime = hasRuntimeConfig(file);
    
    if (hasRuntime) {
      console.log(`✅ ${relativePath} - Already has runtime config`);
      alreadyFixed.push(file);
    } else {
      console.log(`⚠️  ${relativePath} - Needs runtime config`);
      filesToFix.push(file);
    }
  }
  
  console.log(`\n📊 Status:`);
  console.log(`✅ Already configured: ${alreadyFixed.length}`);
  console.log(`⚠️  Needs fixing: ${filesToFix.length}`);
  
  if (filesToFix.length === 0) {
    console.log('\n🎉 All API routes already have proper runtime configuration!');
    process.exit(0);
  }
  
  console.log('\n🔧 Applying fixes...');
  
  let fixed = 0;
  let errors = 0;
  
  for (const file of filesToFix) {
    const relativePath = path.relative(process.cwd(), file);
    
    if (addRuntimeConfig(file)) {
      console.log(`✅ Fixed: ${relativePath}`);
      fixed++;
    } else {
      console.log(`❌ Failed: ${relativePath}`);
      errors++;
    }
  }
  
  console.log('\n📊 Fix Results:');
  console.log(`✅ Successfully fixed: ${fixed}`);
  console.log(`❌ Failed to fix: ${errors}`);
  
  if (errors === 0) {
    console.log('\n🎉 All API routes now have proper runtime configuration!');
    console.log('🔄 Please restart your development server for changes to take effect:');
    console.log('   npm run dev');
  } else {
    console.log('\n⚠️ Some files could not be automatically fixed.');
    console.log('Please manually add "export const runtime = \'nodejs\';" to these files.');
  }
  
  process.exit(errors > 0 ? 1 : 0);
}

// Handle process signals
process.on('SIGINT', () => {
  console.log('\n\n⏹️ Fix process interrupted by user');
  process.exit(130);
});

// Run the fix
main().catch(error => {
  console.error('💥 Fix script failed:', error);
  process.exit(1);
});