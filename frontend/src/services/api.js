import axios from 'axios';

/**
 * @typedef {'Open' | 'In Progress' | 'Resolved'} IssueStatus
 * @typedef {'Low' | 'Medium' | 'High'} IssuePriority
 * @typedef {'Bug' | 'Feature' | 'Enhancement'} IssueTag
 * @typedef {{ _id: string, title: string, description: string, status: IssueStatus, priority: IssuePriority, tag: IssueTag, createdAt?: string, updatedAt?: string }} Issue
 * @template T
 * @typedef {{ success: boolean, data?: T, error?: string }} ApiResult<T>
 */

const http = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5001',
  headers: { 'Content-Type': 'application/json' },
});

/**
 * @template T
 * @param {Promise<import('axios').AxiosResponse<{ success?: boolean, data?: T, error?: string, message?: string } | T>>} promise
 * @returns {Promise<ApiResult<T>>}
 */
async function fetchWrapper(promise) {
  try {
    const response = await promise;
    return {
      success: response.data?.success ?? true,
      data: response.data?.data ?? response.data,
      error: response.data?.error,
    };
  } catch (err) {
    return {
      success: false,
      error: err.response?.data?.error || err.response?.data?.message || err.message || 'Request failed',
    };
  }
}

/**
 * @param {{ status?: IssueStatus, priority?: IssuePriority, tag?: IssueTag, q?: string }} [params={}]
 * @returns {Promise<ApiResult<Issue[]>>}
 */
export async function listIssues(params = {}) {
  const query = new URLSearchParams();
  if (params.status) query.append('status', params.status);
  if (params.priority) query.append('priority', params.priority);
  if (params.tag) query.append('tag', params.tag);
  if (params.q) query.append('search', params.q);
  return fetchWrapper(http.get(`/api/issues?${query.toString()}`));
}

/**
 * @param {{ title: string, description?: string, status?: IssueStatus, priority?: IssuePriority, tag?: IssueTag }} issue
 * @returns {Promise<ApiResult<Issue>>}
 */
export async function createIssue(issue) {
  return fetchWrapper(http.post('/api/issues', issue));
}

/**
 * @param {string} id
 * @param {Partial<Issue>} issue
 * @returns {Promise<ApiResult<Issue>>}
 */
export async function updateIssue(id, issue) {
  return fetchWrapper(http.put(`/api/issues/${id}`, issue));
}

/**
 * @param {string} id
 * @returns {Promise<ApiResult<{}>>}
 */
export async function deleteIssue(id) {
  return fetchWrapper(http.delete(`/api/issues/${id}`));
}

/**
 * @param {string} q
 * @returns {Promise<ApiResult<Issue[]>>}
 */
export async function searchIssues(q) {
  return fetchWrapper(http.get(`/api/issues?search=${encodeURIComponent(q)}`));
}

const api = {
  http,
  listIssues,
  createIssue,
  updateIssue,
  deleteIssue,
  searchIssues,
};

export default api;
