describe('Axelerant website test', () => {
  it('Visits footer', () => {
    cy.visit('https://www.axelerant.com');
    cy.contains('Subscribe To Our Quarterly Newsletter').should('be.visible');
    //cy.get('input[id=email-dab4339e-ad4d-4016-a71e-b6e05bb7ff3c]').type("Anjali@axelerant.com");
   //cy.get('#hsForm_dab4339e-ad4d-4016-a71e-b6e05bb7ff3c > .hs_submit > .actions > .hs-button').click();
 });


  // Test case 2: Verify the Footer's links
  it('should have the correct Footer links', () => {
    cy.visit('https://www.axelerant.com');
    cy.contains('Who We Are').should('be.visible');
    cy.contains('a', 'About Us').click({ force: true })
    cy.contains("What's the Axelerant difference?").should('be.visible');
    cy.contains('a', 'Careers').click({ force: true })
    cy.contains("Careers").should('be.visible');


    
  });

  
  });



