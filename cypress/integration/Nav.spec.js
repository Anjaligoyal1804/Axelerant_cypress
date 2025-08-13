describe('Axelerant', () => {
// Test case 1: Verify the website's nav
    it('should display all navigation menu items in the header', () => {
    cy.visit('https://www.axelerant.com');  
    cy.get('.cta-menu') 
      .should('be.visible')   
      .click();               

    // Verify work link
    cy.get('.core-menu > :nth-child(1) > a').should('be.visible').and('have.attr', 'href').and('include', '/success-stories');

    // Verify about link
    cy.get('.core-menu > :nth-child(3) > a').should('be.visible').and('have.attr', 'href').and('include', '/about');


    // Verify Contact link
    cy.get('.core-menu > [role="none"] > a').should('be.visible').and('have.attr', 'href').and('include', '/contact');
  });
  });

