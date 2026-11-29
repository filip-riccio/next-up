import { getToken, clearSession } from "@/lib/session";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

// Thrown for any response that isn't 2xx. `status` lets callers tell a
// logged-out 401 from a 404, and `fieldErrors` holds Laravel's 422
// validation messages keyed by field name, e.g. { name: ["The name field is required."] }.
export class ApiError extends Error {
  constructor(status, body) {
    super(body?.message ?? `Request failed (${status})`);
    this.status = status;
    this.fieldErrors = body?.errors ?? {};
  }
}

// A message to show the user for any error from request().
// ApiErrors carry the API's own message. Anything else means fetch itself
// failed: offline, or the API is down.
export function describeError(error) {
  if (error instanceof ApiError) return error.message;
  return "Can't reach the server. Check your connection and try again.";
}

// Sends one request to the API and returns the parsed JSON.
// The token comes from the session (sessionStorage), so this only works in the browser.
export default class ApiClient {
  async request(path, { method = "GET", body } = {}) {
    const token = getToken();

    const response = await fetch(`${BASE_URL}${path}`, {
      method,
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        // The API names each login token after this header.
        "X-Integration-Name": "next-up-web",
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: body && JSON.stringify(body),
    });

    // Errors still have a JSON body, so read it either way.
    const data = await response.json().catch(() => null);

    // The token has expired or been revoked: log out. RequireLogin sees the
    // session change and sends the user to /login, so no page has to handle it.
    if (response.status === 401) {
      clearSession();
    }

    if (!response.ok) {
      throw new ApiError(response.status, data);
    }

    return data;
  }
}
