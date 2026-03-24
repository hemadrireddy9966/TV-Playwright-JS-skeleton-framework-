/** 
* Cucumber Configuration File * 
* This file configures Cucumber.js test runner settings including feature file paths, 
* step definition locations, reporting options, and execution parameters. 
**/
module.exports = { 
  default: { 
    // Remove the paths: [...] line from here! 
    require: ["step_definitions/**/*.js", "hooks/hooks.js"], 
    format: ["allure-cucumberjs/reporter"], 
    formatOptions: { 
    snippetInterface: "async-await"
    // ... (keep the rest of your config) 
  },
  retry: 0 
 }, 
};