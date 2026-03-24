/**
 * objectHandler.js - Centralized Page Object Manager
 * 
 * This class instantiates and manages all page objects for the application.
 * All page objects are created in one place, making it easy to:
 * - Access page objects from step definitions
 * - Enable IDE navigation (Ctrl+Click) to page object methods
 * - Maintain a single source of truth for page object instances
 * 
 *  Usage:
 *   const handler = new objectHandler(this.page);
 *   await handler.login.enterEmail('test@example.com');
 *   await handler.translateVideo.selectVideo();
 */




const AuthPage  = require('../pages/LoginPage')

class objectHandler{

  constructor(page){
   this.page=page;
   // /** @type {AuthPage} */ // optional
   this.signup_in = new AuthPage(page)

  }
}

module.exports={objectHandler};
