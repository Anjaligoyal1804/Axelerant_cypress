describe('Axelerant contactusform',()=>{
    it('verify contact us form',()=>{
    cy.visit('https://www.axelerant.com/contact');  
    cy.contains('Let’s work together.').should('be.visible');  // Assert that the title contains "Axelerant"
    });

    it('should display the contact form on the page', () => {
    //cy.visit('https://www.axelerant.com/contact');  // Visit the contact page

    // Verify that the form is visible
     cy.get('form')  // Assuming the form has a <form> tag (adjust selector if necessary)
      .should('be.visible');

    // Verify that the name input field is visible
    cy.get('input[name="full_name"]')  // Replace with the actual selector for the "name" input field
      .should('be.visible');

    // Verify that the email input field is visible
    cy.get('input[name="email"]')  // Replace with the actual selector for the "email" input field
      .should('be.visible');
      
    cy.get('input[name="company"]')  // Replace with the actual selector for the "company" input field
      .should('be.visible');

      cy.get('input[name="how_did_you_hear_about_us_"]')  // Replace with the actual selector for the "how_did_you_hear_about_us_" input
      .should('be.visible');

    // Verify that the message textarea is visible
    cy.get('textarea[name="message"]')  // Replace with the actual selector for the "how_did_you_hear_about_us_" input
      .should('be.visible');

      
  });
})


describe('Contact Form Submission', () => {
  it('should submit the form with valid data', () => {
    cy.visit('https://www.axelerant.com/contact');  // Visit the contact page

    // Fill in the form fields with valid data
    cy.get('input[name="full_name"]').type('John Doe');  // Type name
    cy.get('input[id="email-f63c25fc-b30f-410b-9d83-48cd968c2b34_3429"]').type('Anjali.goyal@axelerant.com');  // Type email
    cy.get('input[name="company"]').type('Axelerant');  // Type company
    cy.get('input[name="how_did_you_hear_about_us_"]').type('from client');  // Type text

    cy.get('textarea[name="message"]').type('QA testing');  // Type message

    // Submit the form
   // cy.get('#hsForm_f63c25fc-b30f-410b-9d83-48cd968c2b34_3429 > .hs_submit > .actions > .hs-button').click();  // Replace with actual submit button selector

    // Verify that the success message is displayed
    cy.contains('Thank You!').should('be.visible'); 
    
  });
});