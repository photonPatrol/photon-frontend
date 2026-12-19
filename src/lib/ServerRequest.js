/**
 * List of functions to be called when an unauthorized request is made.
 * @type {Function[]}
 */
const unauthorizedFunctions = [];

/**
 * Adds a function to the list of unauthorized functions.
 *
 * @param {Function} unauthorizedFunction - The function to be called on unauthorized request.
 */
function onUnauthorized(unauthorizedFunction) {
  // Not a function to add
  if (typeof unauthorizedFunction !== "function") {
    return;
  }

  unauthorizedFunctions.push(unauthorizedFunction);
}

/**
 * Makes a request to the specified URL with the given method and body.
 *
 * @param {string} url - The URL to request.
 * @param {string} method - The HTTP method to use.
 * @param {Object} [body] - The request body.
 * @param {Function} onFailFunction - The errors that should throw an error
 * @returns {Promise<Response>} The fetch response.
 */
async function request(url, method, body) {
  const params = {
    method,
    headers: {
      "Content-Type": "application/json",
    },
  };

  if (body) {
    params.body = JSON.stringify({ ...body });
  }

  const response = await fetch(url, params);

  // Check if request is not authorized.
  if (response.status === 401 || response.status === 403) {
    unauthorizedFunctions.forEach((f) => f());
  }

  return response;
}

/**
 * Makes a request to the specified URL with the given method and body,
 * and parses the response as JSON.
 *
 * @param {string} url - The URL to request.
 * @param {string} method - The HTTP method to use.
 * @param {Object} [body] - The request body.
 * @param {Function} onFailFunction - The errors that should throw an error
 * @returns {Promise<Object>} The response data as JSON.
 */
async function requestJson(url, method, body, onFailFunction) {
  const response = await request(url, method, body, onFailFunction);
  const json = await response.json();

  if (typeof onFailFunction === "function" && response.status >= 400) {
    return onFailFunction(response.status);
  }

  return json;
}

/**
 * Logs in a user with the specified username and password.
 *
 * @param {string} username - The username.
 * @param {string} password - The password.
 * @returns {Promise<boolean>} Whether the login was successful.
 */
async function login(username, password) {
  const response = await request("/api/login", "POST", { username, password });
  return response.status === 200;
}

/**
 * Logs out the current user.
 */
async function logout() {
  const response = await request("/api/logout", "POST");

  if (response.status !== 200) {
    return;
  }

  unauthorizedFunctions.forEach((f) => f());
}

/**
 * Retrieves the current state.
 *
 * @returns {Promise<Object>} The state data.
 */
async function state() {
  const json = await requestJson("/api/state", "GET");
  return json;
}

/**
 * Registers a new user with the specified username and password.
 *
 * @param {string} username - The username.
 * @param {string} password - The password.
 * @returns {Promise<boolean>} Whether the registration was successful.
 */
async function register(username, password) {
  const response = await request("/api/register", "POST", {
    username,
    password,
  });
  return response.status;
}

/**
 * Retrieves the list of hardware.
 *
 * @returns {Promise<Object>} The hardware list.
 */
async function getHardwareList() {
  const json = await requestJson("/api/v1/hardware", "GET");
  return json;
}

/**
 * Retrieves a specific hardware item by its ID.
 *
 * @param {number} id - The ID of the hardware item.
 * @returns {Promise<Object>} The hardware data.
 */
async function getHardware(id) {
  const json = await requestJson(`/api/v1/hardware/${Number(id)}`, "GET");
  return json;
}

/**
 * Creates a new hardware item.
 *
 * @returns {Promise<Object>} The newly created hardware data.
 */
async function createHardware() {
  const json = await requestJson("/api/v1/hardware", "POST");
  return json;
}

/**
 * Deletes a specific hardware item by its ID.
 *
 * @param {number} id - The ID of the hardware item.
 * @returns {Promise<Object>} The response data.
 */
async function deleteHardware(id) {
  const json = await requestJson(`/api/v1/hardware/${Number(id)}`, "DELETE");
  return json;
}

/**
 * Toggles a specific hardware item by its ID.
 *
 * @param {number} id - The ID of the hardware item.
 * @returns {Promise<Object>} The response data.
 */
async function toggleHardware(id) {
  const json = await requestJson(
    `/api/v1/hardware/${Number(id)}/toggle`,
    "PUT"
  );
  return json;
}

/**
 * Retrieves the list of measurements for a specific token.
 *
 * @param {string} token - The token.
 * @returns {Promise<Object>} The measurement list.
 */
async function getMeasurementList(token) {
  const json = await requestJson(
    `/api/v1/measurement/${token}?after=-1`,
    "GET",
    null,
    (request) => []
  );
  return json;
}

/**
 * Retrieves specific measurements for a token.
 *
 * @param {string} token - The token.
 * @param {string} measurement - The measurement type.
 * @param {string} group - The group type.
 * @param {number} after - The after timestamp.
 * @returns {Promise<Object>} The measurement data.
 */
async function getMeasurements(token, measurement, group, after) {
  const json = await requestJson(
    `/api/v1/measurement/${token}/${measurement}?groupBy=${group}&after=${after}`,
    "GET",
    null,
    (request) => []
  );

  return json;
}

export default {
  onUnauthorized,
  login,
  logout,
  state,
  register,
  getHardware,
  getHardwareList,
  createHardware,
  deleteHardware,
  getMeasurementList,
  getMeasurements,
  toggleHardware,
};
