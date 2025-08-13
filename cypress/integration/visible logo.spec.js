describe('Axelerant website test', () => {
  it('Visits the axelerant website', () => {
    cy.visit('https://www.axelerant.com');
    cy.get('.header_logo_light > #hs_cos_wrapper_header_logo > #hs_cos_wrapper_header_logo_hs_logo_widget > #hs-link-header_logo_hs_logo_widget > .hs-image-widget').should('be.visible') ;
  });


  // Test case 2: Verify the website's title
  it('should have the correct title', () => {
    cy.visit('https://www.axelerant.com');  // Replace with your website URL
    cy.title().should('eq','People and Digital Experience Services | Axelerant');  // Assert that the title contains "Axelerant"
  });

  
  });



