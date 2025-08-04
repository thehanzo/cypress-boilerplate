describe('Example Test Suite', () => {
  beforeEach(() => {
    // Visit the base URL before each test
    cy.visit('/')
  })

  it('should display the homepage', () => {
    // Basic test to check if page loads
    cy.contains('Welcome').should('be.visible')
    cy.title().should('not.be.empty')
  })

  it('should use custom commands', () => {
    // Example using custom commands from commands.js
    cy.waitForElement('body')
    cy.takeScreenshot('homepage')
  })

  it('should work with fixtures', () => {
    // Load and use fixture data
    cy.fixture('example').then((data) => {
      expect(data).to.have.property('name')
      expect(data.users).to.have.length(2)
    })
  })

  it('should handle form interactions', () => {
    // Example form testing (adjust selectors based on your app)
    const formData = {
      email: 'test@example.com',
      password: 'password123'
    }
    
    // This assumes you have a form with data-cy attributes
    // cy.fillForm(formData)
    // cy.get('[data-cy="submit"]').click()
    
    cy.log('Form test would run here with actual form elements')
  })

  it('should test API endpoints', () => {
    // Example API testing
    cy.apiRequest('GET', '/api/health').then((response) => {
      expect(response.status).to.eq(200)
    })
  })

  it('should handle user authentication', () => {
    // Example using login custom command
    cy.fixture('users').then((users) => {
      const testUser = users[1] // Get test user from fixture
      // cy.login(testUser.email, testUser.password)
      cy.log(`Would login with ${testUser.email}`)
    })
  })

  it('should test responsive design', () => {
    // Test different viewport sizes
    cy.viewport('iphone-6')
    cy.get('body').should('be.visible')
    
    cy.viewport('macbook-15')
    cy.get('body').should('be.visible')
  })

  it('should handle network requests', () => {
    // Intercept and mock API calls
    cy.intercept('GET', '/api/users', { fixture: 'users.json' }).as('getUsers')
    
    // Trigger the API call (adjust based on your app)
    // cy.get('[data-cy="load-users"]').click()
    
    // Wait for the intercepted request
    // cy.wait('@getUsers')
    
    cy.log('Network request test would run here')
  })
})
