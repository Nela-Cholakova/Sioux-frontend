describe('Employee Login and Request Package Pickup', () => {
    beforeEach(() => {
        cy.visit('/');

        cy.get('input[placeholder="Enter your email"]').type('bob@example.com');
        cy.get('input[placeholder="Enter your password"]').type('password');
        cy.contains('button', 'Sign In').click();

        cy.contains('Request Sending Order').should('be.visible');

        cy.window().then((win) => {
            const token = win.localStorage.getItem('token');
            expect(token).to.exist;
            cy.wrap(token).as('authToken');
        });
    });

    it('should submit a package pickup request', function () {
        cy.contains('Request Sending Order').click();

        cy.url().should('include', '/request-package');

        cy.get('input[placeholder="Receiver\'s user Email"]').type('emma@example.com');

        cy.get('.form-group')
            .contains('Sending Lab')
            .parent()
            .within(() => {
                cy.get('button').click();
            });

        cy.get('.dropdown-menu').should('be.visible');

        cy.get('.dropdown-item').first().click();

        cy.get('.form-group')
            .contains('Delivery Lab')
            .parent()
            .within(() => {
                cy.get('button').click();
            });

        cy.get('.dropdown-menu').should('be.visible');
        cy.get('.dropdown-item').eq(1).click();

        cy.get('input[placeholder="Package weight in kilograms"]').type('2.5');

        cy.contains('button', 'Request Pickup').should('not.be.disabled').click();

        cy.contains('Your pickup request has been submitted successfully!').should('be.visible');
    });
});
