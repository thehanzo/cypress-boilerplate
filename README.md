# Cypress Boilerplate

A simple and comprehensive Cypress boilerplate project with all necessary configuration files and examples.

## Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn

### Installation
1. Clone this repository
2. Install dependencies:
   ```bash
   npm install
   ```

### Running Tests

#### Open Cypress Test Runner (Interactive Mode)
```bash
npm run cy:open
# or
npm run test:open
```

#### Run Tests in Headless Mode
```bash
npm run cy:run
# or
npm run test
```

#### Run Tests in Specific Browser
```bash
npm run cy:run:chrome
npm run cy:run:firefox
npm run cy:run:edge
```

#### Run Specific Test File
```bash
npm run cy:run:spec cypress/e2e/example.cy.js
```

## Project Structure

```
cypress-boilerplate/
├── cypress/
│   ├── e2e/                    # End-to-end test files
│   │   └── example.cy.js       # Example test file
│   ├── fixtures/               # Test data files
│   │   ├── example.json        # Example fixture data
│   │   └── users.json          # User test data
│   └── support/                # Support files and custom commands
│       ├── commands.js         # Custom Cypress commands
│       ├── component.js        # Component testing support
│       └── e2e.js             # E2E testing support
├── cypress.config.js           # Main Cypress configuration
├── package.json               # Project dependencies and scripts
└── README.md                  # This file
```

## Configuration

### Cypress Configuration (`cypress.config.js`)
- **Base URL**: Set to `http://localhost:3000` (modify as needed)
- **Viewport**: 1280x720 (customizable)
- **Timeouts**: 10 seconds for commands and requests
- **Test Pattern**: `cypress/e2e/**/*.cy.{js,jsx,ts,tsx}`

### Custom Commands (`cypress/support/commands.js`)
This boilerplate includes several useful custom commands:

- `cy.login(email, password)` - Login with session management
- `cy.apiRequest(method, url, body)` - Make API requests
- `cy.waitForElement(selector)` - Wait for element visibility
- `cy.takeScreenshot(name)` - Take named screenshots
- `cy.fillForm(formData)` - Fill forms with data object
- `cy.setLocalStorage(key, value)` - Manage local storage
- `cy.waitForNetworkIdle()` - Wait for network requests to complete

## Writing Tests

### Basic Test Structure
```javascript
describe('Test Suite Name', () => {
  beforeEach(() => {
    cy.visit('/')
  })

  it('should do something', () => {
    // Your test code here
  })
})
```

### Using Fixtures
```javascript
it('should use fixture data', () => {
  cy.fixture('users').then((users) => {
    // Use fixture data
    const testUser = users[0]
    cy.login(testUser.email, testUser.password)
  })
})
```

### API Testing
```javascript
it('should test API endpoints', () => {
  cy.apiRequest('GET', '/api/users').then((response) => {
    expect(response.status).to.eq(200)
    expect(response.body).to.have.property('users')
  })
})
```
