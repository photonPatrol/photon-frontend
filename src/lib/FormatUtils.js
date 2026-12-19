/**
 * Formats a number to two decimal places.
 *
 * @param {number} number - The number to be formatted.
 * @returns {string|*} The formatted number as a string with two decimal places, or the original input if it's not a number.
 *
 * @example
 * // returns '123.46'
 * fDecimal(123.456);
 *
 * @example
 * // returns '0.12'
 * fDecimal(0.1234);
 *
 * @example
 * // returns 123
 * fDecimal('123');
 */
const fDecimal = (number) => {
  if (typeof number !== "number") {
    return number;
  }
  return number.toFixed(2);
};

/**
 * Default export containing the fDecimal function.
 *
 * @type {{ fDecimal: function(number): (string|*) }}
 */
export default {
  fDecimal,
};
