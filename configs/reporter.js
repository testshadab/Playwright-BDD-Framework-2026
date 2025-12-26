import reporter from 'cucumber-html-reporter';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

// Check if running in CI environment
const isCI = process.env.CI === 'true';
console.log('Running in CI:', isCI);

const options = {
  theme: 'bootstrap',
  jsonFile: 'reports/cucumber-report.json',
  output: 'reports/cucumber-report.html',
  reportSuiteAsScenarios: true,
  scenarioTimestamp: true,
  launchReport: !isCI, // Don't auto-launch report in CI/CD
  metadata: {
    'App Version': '1.0.0',
    'Test Environment': process.env.TEST_ENV || 'staging',
    'Browser': process.env.BROWSER_TYPE || 'Chromium',
    'Headless Mode': process.env.HEADLESS !== 'false' ? 'Yes' : 'No',
    'Execution Mode': isCI ? 'GitHub Actions' : 'Local'
  }
};

try {
  reporter.generate(options);
  console.log('Report generated successfully');
} catch (err) {
  console.error('Error generating report:', err);
}

// Remove duplicate call
// reporter.generate(options);