/**
 * Enumeration for page states.
 * @readonly
 * @enum {number}
 */
const PageState = {
  /** The loading state. */
  LOADING: 0,
  /** The not authenticated state. */
  NOT_AUTHED: 1,
  /** The authenticated state. */
  AUTH: 2,
};

/**
 * Enumeration for authentication modes.
 * @readonly
 * @enum {number}
 */
const AuthMode = {
  /** The login mode. */
  LOGIN: 0,
  /** The setup mode. */
  SETUP: 1,
};

/**
 * Array of measurement render keys.
 * @type {string[]}
 */
const MeasurementRender = ["v", "c", "p", "my", "mz"];

/**
 * Object mapping measurement abbreviations to their full descriptions.
 * @type {Object<string, string>}
 */
const MeasurementAbbreviation = {
  v: "Measurement (Solar voltage)",
  c: "Measurement (Solar ampere)",
  p: "Measurement (Solar power)",
  my: "Motor Horizontally",
  mz: "Motor Vertically",
};

/**
 * Gets the full measurement name from an abbreviation.
 *
 * @param {string} messageAbbreviation - The abbreviation of the measurement.
 * @returns {string} The full measurement name.
 */
const getMeasurementName = (messageAbbreviation) => {
  for (const [key, value] of Object.entries(MeasurementAbbreviation)) {
    if (messageAbbreviation.toLowerCase() !== key) {
      continue;
    }
    return value;
  }

  return messageAbbreviation;
};

const fd = (number) => {
  return number.toLocaleString("en-US", {
    minimumIntegerDigits: 2,
    useGrouping: false,
  });
};

const createDiagrammRange = (name, time, group, tolerance, displayTime) => {
  return {
    name,
    time,
    group,
    tolerance,
    displayTime,
  };
};

const DiagrammRange = {
  PAST_1: createDiagrammRange(
    "1 minute",
    60000,
    1000,
    5000,
    (date) => `${fd(date.getMinutes())}:${fd(date.getSeconds())}`
  ),
  PAST_5: createDiagrammRange(
    "5 minutes",
    300000,
    5000,
    10000,
    (date) => `${fd(date.getMinutes())}:${fd(date.getSeconds())}`
  ),
  PAST_30: createDiagrammRange(
    "30 minutes",
    1800000,
    30000,
    10000,
    (date) =>
      `${fd(date.getHours())}:${fd(date.getMinutes())}:${fd(date.getSeconds())}`
  ),
  PAST_60: createDiagrammRange(
    "1 hour",
    3600000,
    60000,
    10000,
    (date) =>
      `${fd(date.getHours())}:${fd(date.getMinutes())}:${fd(date.getSeconds())}`
  ),
  PAST_180: createDiagrammRange(
    "3 hours",
    10800000,
    180000,
    10000,
    (date) => `${fd(date.getHours())}:${fd(date.getMinutes())}`
  ),
  PAST_1440: createDiagrammRange(
    "1 day",
    86400000,
    1440000,
    10000,
    (date) =>
      `${fd(date.getDate())}.${fd(date.getMonth())} ${fd(date.getHours())}:${fd(
        date.getMinutes()
      )}`
  ),
  PAST_10080: createDiagrammRange(
    "1 week",
    604800000,
    10080000,
    10000,
    (date) => `${fd(date.getDate())}.${fd(date.getMonth())}`
  ),
  PAST_40320: createDiagrammRange(
    "1 Month",
    2419200000,
    40320000,
    10000,
    (date) => `${fd(date.getDate())}.${fd(date.getMonth())}`
  ),
};

export default {
  PageState,
  AuthMode,
  MeasurementRender,
  MeasurementAbbreviation,
  getMeasurementName,
  DiagrammRange,
};
