# Healthcare Plus - Testing Guide

This guide provides comprehensive instructions for testing the admin and doctor panels integration.

## 🚀 Quick Start Testing

### 1. Integration Test Suite (Recommended)

Run the complete integration test suite:
```bash
npm run test:integration
```

### 2. Browser-Based Testing

Access the interactive test suite in your browser:
```
http://localhost:3000/?test=true
```

### 3. Individual Panel Testing

Test specific panels:
```bash
# Admin panel integration
npm run test:admin

# Doctor panel integration
npm run test:doctor
```

## 🔧 Test Components

### Integration Test Suite

The integration test suite (`/components/IntegrationTestSuite.tsx`) provides:

- **API Connectivity Tests**: Verifies all API endpoints are responding
- **Admin Panel Tests**: Tests admin functionality and data management
- **Doctor Panel Tests**: Tests doctor workflow and patient management
- **Data Integrity Tests**: Validates data structure and relationships
- **Security & Compliance Tests**: Verifies authentication and compliance frameworks

### Test Launcher

The test launcher (`/components/TestLauncher.tsx`) provides:

- Quick connectivity tests
- System status overview
- Easy access to full test suite
- Environment information display

## 📊 Admin Panel Testing

### Core Features to Test

1. **Dashboard**
   - Statistics calculation
   - Recent appointments display
   - Quick action buttons

2. **Doctor Management**
   - Add new doctors
   - Edit doctor profiles
   - View doctor details
   - Manage doctor status

3. **Appointment Management**
   - View appointments
   - Create new appointments
   - Edit appointment details
   - Update appointment status

4. **Content Management**
   - Site information editing
   - Branding asset uploads
   - Legal document management

5. **News & Ticker**
   - Create news articles
   - Manage ticker messages
   - Publish/unpublish content

### Testing Checklist

- [ ] Admin login functionality
- [ ] Dashboard stats display correctly
- [ ] Doctor CRUD operations work
- [ ] Appointment CRUD operations work
- [ ] Service management functions
- [ ] News article creation/editing
- [ ] Ticker message management
- [ ] Branding asset uploads
- [ ] Content editing saves properly
- [ ] All modals open/close correctly

## 👨‍⚕️ Doctor Panel Testing

### Core Features to Test

1. **Appointment Management**
   - View today's appointments
   - Filter by date/search terms
   - Update appointment status
   - Access patient details

2. **Medical Documentation**
   - Medical notes creation
   - Prescription writing
   - Medical certificate generation
   - Referral letter creation

3. **Patient Communication**
   - Video consultation access
   - Contact information display
   - Emergency referral system

### Testing Checklist

- [ ] Doctor login functionality
- [ ] Appointment list displays correctly
- [ ] Search and filter work
- [ ] Appointment status updates
- [ ] Medical notes modal functions
- [ ] Prescription modal works
- [ ] Certificate generation works
- [ ] Referral system functions
- [ ] Google Meet integration works
- [ ] Emergency referral modal opens

## 🌐 API Testing

### Endpoint Testing

Test all API endpoints manually:

```bash
# Basic connectivity
curl http://localhost:3000/api
curl http://localhost:3000/api/ping
curl http://localhost:3000/api/health

# Data endpoints
curl http://localhost:3000/api/doctors
curl http://localhost:3000/api/appointments
curl http://localhost:3000/api/services
curl http://localhost:3000/api/news

# Authentication
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"test"}'
```

### Expected Responses

All endpoints should return:
- Status code 200 (unless otherwise expected)
- Valid JSON response
- Appropriate data structure
- No error messages in console

## 🔍 Debugging Failed Tests

### Common Issues and Solutions

1. **API Connection Failures**
   ```bash
   # Check if server is running
   npm run dev
   
   # Test basic connectivity
   npm run api:ping
   ```

2. **Database Connection Issues**
   ```bash
   # Verify MongoDB connection
   npm run api:test:process
   ```

3. **Authentication Problems**
   ```bash
   # Test auth endpoints
   npm run test:auth
   ```

4. **Missing Environment Variables**
   - Check `.env.local` exists
   - Verify all required variables are set
   - Restart development server

### Test Logs

Integration tests provide detailed logs:
- ✅ Passed tests show green checkmarks
- ❌ Failed tests show red X marks
- ⚠️ Warnings show yellow warning symbols
- Duration and status codes for each test

## 📱 Browser Testing

### Desktop Testing

1. Open admin panel: `http://localhost:3000/admin`
2. Login with credentials
3. Test each tab and feature
4. Verify responsive design

### Mobile Testing

1. Use browser dev tools to simulate mobile
2. Test admin panel on tablet (768px+)
3. Verify touch interactions work
4. Check modal responsiveness

### Cross-browser Testing

Test in:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🚨 Error Handling Testing

### Intentional Error Testing

1. **Network Errors**
   - Disconnect internet
   - Test offline behavior
   - Verify error messages

2. **Invalid Data**
   - Submit forms with invalid data
   - Test field validation
   - Check error handling

3. **Authentication Errors**
   - Try invalid credentials
   - Test session expiration
   - Verify logout behavior

## 📈 Performance Testing

### Load Testing

```bash
# Run performance tests
npm run test:integration
```

### Performance Metrics

Monitor:
- API response times (< 1000ms ideal)
- Page load times
- Modal open/close speed
- Data update responsiveness

### Optimization Checks

- [ ] Images are optimized
- [ ] API calls are efficient
- [ ] No memory leaks in long sessions
- [ ] Smooth animations and transitions

## 🔐 Security Testing

### Authentication Testing

- [ ] Invalid credentials rejected
- [ ] Session management works
- [ ] Role-based access enforced
- [ ] Logout clears session

### Data Protection Testing

- [ ] Sensitive data not exposed in URLs
- [ ] API responses don't leak sensitive info
- [ ] Form data validation prevents injection
- [ ] File uploads are secure

## 📋 Test Reporting

### Automated Reports

Integration tests generate reports showing:
- Total tests run
- Pass/fail counts
- Success rate percentage
- Failed test details
- Performance metrics
- Recommendations

### Manual Test Reports

Document:
- Features tested
- Issues found
- Steps to reproduce bugs
- Browser/device information
- Screenshots of issues

## 🎯 Testing Best Practices

1. **Test Early and Often**
   - Run tests after each feature addition
   - Test in development environment first
   - Verify fixes with tests

2. **Comprehensive Coverage**
   - Test happy paths
   - Test error conditions
   - Test edge cases

3. **Real Data Testing**
   - Use realistic test data
   - Test with multiple doctor profiles
   - Test with various appointment types

4. **User Journey Testing**
   - Test complete workflows
   - Admin creating and managing content
   - Doctor managing patient appointments

## 🆘 Getting Help

If tests are failing:

1. Check the [TROUBLESHOOTING.md](./TROUBLESHOOTING.md) guide
2. Run `npm run troubleshoot` for automated diagnostics
3. Check the browser console for JavaScript errors
4. Verify all environment variables are set correctly
5. Ensure database is running and accessible

## 🔄 Continuous Testing

### Development Workflow

1. Make changes to code
2. Run quick tests: `npm run test:integration`
3. Check browser test suite: `/?test=true`
4. Test affected functionality manually
5. Commit when all tests pass

### Pre-deployment Testing

Before deploying:
- [ ] All integration tests pass
- [ ] Manual testing completed
- [ ] Performance metrics acceptable
- [ ] Security tests pass
- [ ] Cross-browser testing done

---

## Test Environment Setup

Make sure your environment is properly configured:

```bash
# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local with your values

# Start development server
npm run dev

# Run tests
npm run test:integration
```

For more detailed setup instructions, see [README.md](./README.md).