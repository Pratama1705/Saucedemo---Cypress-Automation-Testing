const { defineConfig } = require('cypress');
const { getObjectModels } = require('./cypress/utils/YAMLReader');
const { generateWordReport } = require('./cypress/utils/ReportGenerator');
const { collectors } = require('./cypress/utils/ReportHTMLCollector');

module.exports = defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
      on('task', {
        // Run YAML Reader to Get Object Selectors
        getObjectModels({ component, language }) {
          return getObjectModels(component, language);
        },

        // Generate Word Report
        generateWordReport({ testState, testCaseName, screenshots }) {
          return generateWordReport(testState, testCaseName, screenshots);
        },

        // Generate HTML Report
        collectors({ htmlDataObject }) {
          return collectors(htmlDataObject);
        },
      });

      return config;
    },
  },
});
