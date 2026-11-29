import ApiClient from "./ApiClient";
import ResourceApi, { query } from "./ResourceApi";

// Resources with extra "list by parent" routes get a subclass.
// The rest are plain ResourceApi instances.

class TasksApi extends ResourceApi {
  forProject(projectId, { page } = {}) {
    return this.request(`${this.path}/projects/${projectId}` + query({ page }));
  }
}

class MilestonesApi extends ResourceApi {
  forProject(projectId, { page } = {}) {
    return this.request(`${this.path}/projects/${projectId}` + query({ page }));
  }
}

class CommentsApi extends ResourceApi {
  forProject(projectId, { page } = {}) {
    return this.request(`${this.path}/projects/${projectId}` + query({ page }));
  }

  forTask(taskId, { page } = {}) {
    return this.request(`${this.path}/tasks/${taskId}` + query({ page }));
  }
}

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
export const tasks = new TasksApi("/tasks");
export const milestones = new MilestonesApi("/milestones");
export const checklistItems = new ResourceApi("/checklist-items");
export const comments = new CommentsApi("/comments");
export const users = new UsersApi();

export { ApiError, describeError } from "./ApiClient";
