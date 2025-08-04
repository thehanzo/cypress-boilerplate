// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************

// -- This is a parent command --
Cypress.Commands.add('login', (email, password) => {
  cy.session([email, password], () => {
    cy.visit('/login')
    cy.get('[data-cy="email"]').type(email)
    cy.get('[data-cy="password"]').type(password)
    cy.get('[data-cy="login-button"]').click()
    cy.url().should('not.include', '/login')
  })
})

// -- This is a child command --
Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => {
  // Custom drag implementation
  return cy.wrap(subject).trigger('mousedown', { which: 1 })
    .trigger('mousemove', options)
    .trigger('mouseup')
})

// -- This is a dual command --
Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => {
  // Custom dismiss implementation
  if (subject) {
    return cy.wrap(subject).click()
  } else {
    return cy.get('body').type('{esc}')
  }
})

// Custom command for API requests
Cypress.Commands.add('apiRequest', (method, url, body = {}) => {
  return cy.request({
    method: method,
    url: url,
    body: body,
    headers: {
      'Content-Type': 'application/json',
    },
  })
})

// Custom command for waiting for element to be visible
Cypress.Commands.add('waitForElement', (selector, timeout = 10000) => {
  return cy.get(selector, { timeout }).should('be.visible')
})

// Custom command for taking screenshots with custom names
Cypress.Commands.add('takeScreenshot', (name) => {
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-')
  cy.screenshot(`${name}-${timestamp}`)
})

// Custom command for form filling
Cypress.Commands.add('fillForm', (formData) => {
  Object.keys(formData).forEach(field => {
    cy.get(`[data-cy="${field}"]`).clear().type(formData[field])
  })
})

// Custom command for checking accessibility
Cypress.Commands.add('checkA11y', (selector = null) => {
  // This would require cypress-axe plugin
  // cy.injectAxe()
  // cy.checkA11y(selector)
  cy.log('A11y check would run here with cypress-axe plugin')
})

// Custom command for local storage manipulation
Cypress.Commands.add('setLocalStorage', (key, value) => {
  cy.window().then((window) => {
    window.localStorage.setItem(key, value)
  })
})

Cypress.Commands.add('getLocalStorage', (key) => {
  return cy.window().then((window) => {
    return window.localStorage.getItem(key)
  })
})

// Custom command for cookie management
Cypress.Commands.add('setAuthCookie', (token) => {
  cy.setCookie('auth-token', token, {
    httpOnly: true,
    secure: true,
    sameSite: 'strict'
  })
})

// Custom command for database seeding (would require backend API)
Cypress.Commands.add('seedDatabase', (fixture) => {
  cy.task('seedDb', fixture)
})

// Custom command for waiting for network requests
Cypress.Commands.add('waitForNetworkIdle', (timeout = 5000) => {
  cy.intercept('**').as('allRequests')
  cy.wait('@allRequests', { timeout })
})
