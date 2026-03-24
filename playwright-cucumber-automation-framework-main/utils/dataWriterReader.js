/**
 * DataReader - Data File Reading Utility
 * 
 * Provides methods for reading and parsing various data file formats including JSON, CSV,
 * and other common data formats used in test automation.
 * 
 * @author Your Name
 * @version 1.0.0
 * @since 2024
 */

const fs = require('fs')
const path = require('path')

/**
 * DataReader utility class for reading and parsing data files
 * 
 * This class provides methods for reading various data file formats including JSON, CSV,
 * and other common data formats used in test automation. It includes error handling
 * and validation for file operations.
 * 
 * @example
 * const testData = DataReader.readJson('test-data/user-data.json');
 */
class DataReader {
  /**
   * Reads and parses a JSON file
   * 
   * @param {string} filePath - Path to the JSON file
   * @returns {Object} Parsed JSON data
   * @throws {Error} If file cannot be read or parsed
   * 
   * @example
   * const userData = DataReader.readJson('test-data/users.json');
   */
  static readJson(filePath) {
    try {
      const rawData = fs.readFileSync(filePath, 'utf8');
      return JSON.parse(rawData);
    } catch (error) {
      throw new Error(`Failed to read JSON file ${filePath}: ${error.message}`);
    }
  }
  /**
* Create or overwrite JSON file with latest URL
* @param {string} filePath - Full file path (e.g. ./utils/magiclink.json)
* @param {string} url - URL to store
* @param {string} keyname - URL to store
*/
  static writeCustomFile(filePath, url, keyname) {
    // Ensure directory exists
    const dir = path.dirname(filePath);
    fs.mkdirSync(dir, { recursive: true });

    // Always write fresh data (old data is removed)
    const data = {
      [keyname]: url,
      updatedAt: new Date().toISOString()
    };

    // Overwrite file content
    fs.writeFileSync(
      filePath,
      JSON.stringify(data, null, 2),
      'utf8'
    );
  }
  /**
   * 
   * @param {string} inputValue 
   * @returns 
   */
  static multipleDynamicValueXpathGen(identifier, inputValue) {

    // validate that xpath template is provided
    if (!identifier) {
      throw new Error('identifier is undefined');
    }

    // validate that dynamic value(s) are provided
    if (!inputValue) {
      throw new Error('inputValue is undefined');
    }

    // split input by comma and remove extra spaces from each value
    const values = inputValue.split(',').map(v => v.trim());

    // loop through each value to replace numbered placeholders
    values.forEach((value, index) => {

      // create regex for <dynamic value1>, <dynamic value2>, etc.
      // index starts from 0, so we add 1
      const placeholderRegex = new RegExp(`<dynamic value${index + 1}>`, 'g');

      // replace matching numbered placeholder with actual value
      // if placeholder does not exist, nothing happens
      identifier = identifier.replace(placeholderRegex, value);
    });

    // replace unnumbered placeholder <dynamic value> with first value
    // safe even if <dynamic value> does not exist
    identifier = identifier.replace(
      new RegExp(`<dynamic value>`, 'g'),
      values[0]
    );

    // return the final xpath with all dynamic values replaced
    return identifier;
  }

}

module.exports = DataReader;