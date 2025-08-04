// ***********************************************************
// This example support/e2e.js is processed and
// loaded automatically before your test files.
//
// This is a great place to put global configuration and
// behavior that modifies Cypress.
//
// You can change the location of this file or turn off
// automatically serving support files with the
// 'supportFile' configuration option.
//
// You can read more here:
// https://on.cypress.io/configuration
// ***********************************************************

// Import commands.js using ES2015 syntax:
import './commands'

// Alternatively you can use CommonJS syntax:
// require('./commands')

// Import Cypress commands
import 'cypress-commands'

// Global configuration
Cypress.on('uncaught:exception', (err, runnable) => {
  // returning false here prevents Cypress from
  // failing the test on uncaught exceptions
  console.log('Uncaught exception:', err.message)
  return false
})

// Custom before and after hooks
beforeEach(() => {
  // Run before each test
  cy.log('Starting test...')
})

afterEach(() => {
  // Run after each test
  cy.log('Test completed')
})

// Global custom commands or overrides can be added here
Cypress.Commands.overwrite('visit', (originalFn, url, options) => {
  // Add custom logic before visiting a page
  cy.log(`Visiting: ${url}`)
  return originalFn(url, options)
})
