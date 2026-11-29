import ApiClient from "./ApiClient";

// The five CRUD calls every resource shares. Lists come back as
// { data, meta }, a single record comes back as the bare object, and
// writes come back as 202 with only a message.
export default class ResourceApi extends ApiClient {
  constructor(path) {
    super();
    this.path = path;
  }

  list({ page, perPage, include } = {}) {
    return this.request(this.path + query({ page, perPage, include }));
  }

  get(id, { include } = {}) {
    return this.request(`${this.path}/${id}` + query({ include }));
  }

  create(fields) {
    return this.request(this.path, { method: "POST", body: fields });
  }

  update(id, fields) {
    return this.request(`${this.path}/${id}`, { method: "PUT", body: fields });
  }

  remove(id) {
    return this.request(`${this.path}/${id}`, { method: "DELETE" });
  }
}

// Builds "?page=2&per_page=100&include=tasks,milestones", skipping anything
// not given. Lists default to 50 per page and the API caps per_page at 100.
// The API wants include as one comma-separated value; include[]= gives a 500.
export function query({ page, perPage, include } = {}) {
  const params = new URLSearchParams();
  if (page) params.set("page", page);
  if (perPage) params.set("per_page", perPage);
  if (include?.length) params.set("include", include.join(","));
  const string = params.toString();
  return string ? `?${string}` : "";
}
