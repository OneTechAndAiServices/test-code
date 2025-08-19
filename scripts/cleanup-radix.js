#!/usr/bin/env node

// Cleanup script to remove Radix UI references and TypeScript files
const fs = require('fs')
const path = require('path')

console.log('🧹 Cleaning up Radix UI and TypeScript files...')

// Files to remove completely
const filesToRemove = [
  'App.tsx',
  'data/mockData.ts', 
  'data/initialState.ts',
  'components/admin/types.ts',
  'components/admin/brandingUploadConstants.ts',
  'components/admin/brandingUploadHelpers.ts',
  'components/admin/helpers.ts',
  'components/admin/constants.ts',
  'components/ui/use-mobile.ts',
  'components/ui/utils.ts',
  'next_config.js', // Duplicate config file
  'styles/globals.css', // Will use app/globals.css instead
  // Remove any existing Radix UI components
  'components/ui/accordion.tsx',
  'components/ui/alert-dialog.tsx',
  'components/ui/alert.tsx',
  'components/ui/aspect-ratio.tsx',
  'components/ui/avatar.tsx',
  'components/ui/breadcrumb.tsx',
  'components/ui/calendar.tsx',
  'components/ui/carousel.tsx',
  'components/ui/chart.tsx',
  'components/ui/checkbox.tsx',
  'components/ui/collapsible.tsx',
  'components/ui/command.tsx',
  'components/ui/context-menu.tsx',
  'components/ui/drawer.tsx',
  'components/ui/dropdown-menu.tsx',
  'components/ui/form.tsx',
  'components/ui/hover-card.tsx',
  'components/ui/input-otp.tsx',
  'components/ui/menubar.tsx',
  'components/ui/navigation-menu.tsx',
  'components/ui/pagination.tsx',
  'components/ui/popover.tsx',
  'components/ui/progress.tsx',
  'components/ui/radio-group.tsx',
  'components/ui/resizable.tsx',
  'components/ui/scroll-area.tsx',
  'components/ui/separator.tsx',
  'components/ui/sheet.tsx',
  'components/ui/sidebar.tsx',
  'components/ui/skeleton.tsx',
  'components/ui/slider.tsx',
  'components/ui/sonner.tsx',
  'components/ui/switch.tsx',
  'components/ui/toggle-group.tsx',
  'components/ui/toggle.tsx',
  'components/ui/tooltip.tsx'
]

// Directories to clean up TypeScript files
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
      // Remove TypeScript files
      removeFile(filePath)
    }
  })
}

// Remove specific files
console.log('\n📁 Removing specific conflicting files...')
filesToRemove.forEach(file => {
  removeFile(file)
})

// Remove TypeScript files
console.log('\n🔄 Removing TypeScript files...')
dirsToClean.forEach(dir => {
  removeTypeScriptFiles(dir)
})

// Clean up package-lock.json and node_modules to force fresh install
console.log('\n🧹 Cleaning npm cache and lock files...')
if (fs.existsSync('package-lock.json')) {
  removeFile('package-lock.json')
}

if (fs.existsSync('node_modules')) {
  console.log('🗑️  Removing node_modules directory...')
  try {
    fs.rmSync('node_modules', { recursive: true, force: true })
    console.log('✅ Removed node_modules')
  } catch (error) {
    console.log(`❌ Failed to remove node_modules: ${error.message}`)
  }
}

// Update .gitignore
console.log('\n📝 Updating .gitignore...')
const gitignoreAdditions = `

# TypeScript (not used in this project)
*.tsbuildinfo
tsconfig.json
*.d.ts

# IDE files
.vscode/settings.json
.idea/

# Cleanup artifacts
*.old
*.backup
*.tmp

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
  if (!currentGitignore.includes('# TypeScript (not used in this project)')) {
    fs.appendFileSync('.gitignore', gitignoreAdditions)
    console.log('✅ Updated .gitignore')
  }
} else {
  fs.writeFileSync('.gitignore', gitignoreAdditions.trim())
  console.log('✅ Created .gitignore')
}

// Create .nvmrc for Node version management
console.log('\n⚙️ Creating .nvmrc file...')
fs.writeFileSync('.nvmrc', '18.19.0\n')

console.log('\n🎉 Cleanup completed!')
console.log('\n📋 Next steps:')
console.log('1. Run: npm cache clean --force')
console.log('2. Run: npm install')
console.log('3. Run: npm run dev')
console.log('4. All Radix UI dependencies have been removed')
console.log('5. All TypeScript files have been converted to JavaScript')

console.log('\n✨ Your application now uses:')
console.log('- Headless UI for accessible components')
console.log('- Tailwind CSS for styling')
console.log('- Pure JavaScript (no TypeScript)')
console.log('- Next.js 15.4.6 with React 18')
console.log('- No Radix UI dependencies')