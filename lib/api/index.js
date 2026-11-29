import ApiClient from "./ApiClient";
import ResourceApi, { query } from "./ResourceApi";

// Every resource with full CRUD is a plain ResourceApi. Auth and users have
// their own small classes, because each only has one route.

class AuthApi extends ApiClient {
  // Returns { token, type: "Bearer" }. Wrong details come back as a 422.
  login(email, password) {
    return this.request("/auth/login", {
      method: "POST",
      body: { email, password },
    });
  }
}

// Users only has a list route, so it doesn't get create, update or delete.
class UsersApi extends ApiClient {
  list({ page, perPage } = {}) {
    return this.request("/users" + query({ page, perPage }));
  }
}

export const auth = new AuthApi();
export const projects = new ResourceApi("/projects");
export const tasks = new ResourceApi("/tasks");
export const milestones = new ResourceApi("/milestones");
export const checklistItems = new ResourceApi("/checklist-items");
export const comments = new ResourceApi("/comments");
export const users = new UsersApi();

export { ApiError, describeError } from "./ApiClient";
