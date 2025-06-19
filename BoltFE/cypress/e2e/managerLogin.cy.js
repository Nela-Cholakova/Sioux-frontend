describe('manager Login', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('should login a manager successfully', () => {
    const email = 'admin@example.com';
    const password = 'password';

    cy.get('input[placeholder="Enter your email"]', { timeout: 10000 })
      .should('be.visible')
      .type(email);

    cy.get('input[placeholder="Enter your password"]')
      .should('be.visible')
      .type(password);

    cy.contains('button', 'Sign In').click();

    cy.url({ timeout: 10000 }).should('include', '/union');
  });
});