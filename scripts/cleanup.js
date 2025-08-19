#!/usr/bin/env node

// Cleanup script to remove conflicting TypeScript files and prepare for JavaScript-only setup
const fs = require('fs')
const path = require('path')

console.log('🧹 Cleaning up project for JavaScript-only setup...')

// Files to remove (TypeScript files that have JavaScript equivalents)
const filesToRemove = [
  'App.tsx',
  'data/mockData.ts', 
  'data/initialState.ts',
  'components/admin/types.ts',
  'components/admin/brandingUploadConstants.ts',
  'components/admin/brandingUploadHelpers.ts',
  'components/admin/helpers.ts',
  'components/ui/use-mobile.ts',
  'components/ui/utils.ts',
  'next_config.js', // Duplicate config file
  'styles/globals.css' // Will use app/globals.css instead
]

// Directories to clean up (remove TypeScript files)
const dirsToClean = [
  'components',
  'components/admin',
  'components/legal', 
  'components/ui',
  'data'
]

function removeFile(filePath) {
  try {
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath)
      console.log(`✅ Removed: ${filePath}`)
      return true
    }
  } catch (error) {
    console.log(`❌ Failed to remove ${filePath}: ${error.message}`)
    return false
  }
  return false
}

function removeTypeScriptFiles(dir) {
  if (!fs.existsSync(dir)) return
  
  const files = fs.readdirSync(dir)
  files.forEach(file => {
    const filePath = path.join(dir, file)
    const stat = fs.statSync(filePath)
    
    if (stat.isDirectory()) {
      // Recursively clean subdirectories
      removeTypeScriptFiles(filePath)
    } else if (file.endsWith('.tsx') || file.endsWith('.ts')) {
      // Check if there's a JavaScript equivalent
      const jsFile = filePath.replace(/\.(tsx|ts)$/, '.js')
      if (fs.existsSync(jsFile)) {
        removeFile(filePath)
      }
    }
  })
}

// Remove specific files
console.log('\n📁 Removing specific conflicting files...')
filesToRemove.forEach(file => {
  removeFile(file)
})

// Remove TypeScript files that have JavaScript equivalents
console.log('\n🔄 Checking for TypeScript files with JavaScript equivalents...')
dirsToClean.forEach(dir => {
  removeTypeScriptFiles(dir)
})

// Create package-lock.json if it doesn't exist (to avoid npm warnings)
if (!fs.existsSync('package-lock.json')) {
  console.log('\n📦 Creating empty package-lock.json...')
  fs.writeFileSync('package-lock.json', JSON.stringify({
    "name": "healthcare-plus-gp-surgery",
    "version": "1.0.0",
    "lockfileVersion": 3,
    "requires": true,
    "packages": {}
  }, null, 2))
}

// Create .nvmrc for Node version management
console.log('\n⚙️ Creating .nvmrc file...')
fs.writeFileSync('.nvmrc', '18.19.0\n')

// Update .gitignore to ignore cleanup artifacts
console.log('\n📝 Updating .gitignore...')
const gitignoreAdditions = `

# Cleanup artifacts
*.old
*.backup
*.tmp

# TypeScript (not used in this project)
*.tsbuildinfo
tsconfig.json

# IDE files
.vscode/settings.json
.idea/

# OS generated files
.DS_Store
.DS_Store?
._*
.Spotlight-V100
.Trashes
ehthumbs.db
Thumbs.db
`

if (fs.existsSync('.gitignore')) {
  const currentGitignore = fs.readFileSync('.gitignore', 'utf8')
  if (!currentGitignore.includes('# Cleanup artifacts')) {
    fs.appendFileSync('.gitignore', gitignoreAdditions)
    console.log('✅ Updated .gitignore')
  }
} else {
  fs.writeFileSync('.gitignore', gitignoreAdditions.trim())
  console.log('✅ Created .gitignore')
}

console.log('\n🎉 Cleanup completed!')
console.log('\n📋 Next steps:')
console.log('1. Run: npm install')
console.log('2. Run: npm run dev')
console.log('3. Check for any remaining TypeScript imports in JavaScript files')

console.log('\n💡 If you encounter import errors, make sure all imports use .js extensions or no extensions for relative imports.')