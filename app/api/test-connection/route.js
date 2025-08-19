import { NextResponse } from 'next/server';

export const runtime = 'nodejs';

export async function GET() {
  try {
    // Test various aspects of the API functionality
    const connectionTests = {
      timestamp: new Date().toISOString(),
      tests: {}
    };

    // Test 1: Basic response
    connectionTests.tests.basicResponse = {
      status: 'PASS',
      message: 'Basic JSON response working'
    };

    // Test 2: Environment access
    try {
      const nodeEnv = process?.env?.NODE_ENV || 'unknown';
      connectionTests.tests.environmentAccess = {
        status: 'PASS',
        message: `Environment access working (NODE_ENV: ${nodeEnv})`
      };
    } catch (error) {
      connectionTests.tests.environmentAccess = {
        status: 'FAIL',
        message: 'Environment variable access failed',
        error: error.message
      };
    }

    // Test 3: Process availability
    try {
      const processAvailable = typeof process !== 'undefined';
      connectionTests.tests.processAvailability = {
        status: processAvailable ? 'PASS' : 'FAIL',
        message: processAvailable ? 'Process object available' : 'Process object not available'
      };
    } catch (error) {
      connectionTests.tests.processAvailability = {
        status: 'FAIL',
        message: 'Process availability check failed',
        error: error.message
      };
    }

    // Test 4: Runtime configuration
    connectionTests.tests.runtimeConfig = {
      status: 'PASS',
      message: 'Runtime configured as nodejs',
      runtime: 'nodejs'
    };

    // Calculate overall status
    const passedTests = Object.values(connectionTests.tests).filter(test => test.status === 'PASS').length;
    const totalTests = Object.keys(connectionTests.tests).length;
    const overallStatus = passedTests === totalTests ? 'ALL_PASS' : 'PARTIAL_PASS';

    return NextResponse.json({
      success: true,
      message: 'Connection test completed',
      overallStatus,
      summary: `${passedTests}/${totalTests} tests passed`,
      ...connectionTests
    });

  } catch (error) {
    console.error('❌ Connection test error:', error);
    return NextResponse.json({
      success: false,
      message: 'Connection test failed',
      error: error.message,
      timestamp: new Date().toISOString()
    }, { status: 500 });
  }
}