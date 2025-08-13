const { defineConfig } = require("cypress");

module.exports = defineConfig({
  projectId: 'j1z7a5',  // Your Cypress project ID
  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
    specPattern: 'cypress/integration/**/*.spec.js'
  },
});
