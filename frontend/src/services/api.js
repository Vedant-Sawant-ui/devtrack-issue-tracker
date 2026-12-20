import axios, { AxiosInstance, AxiosError } from 'axios';

type Issue = {
  _id?: string;
  title: string;
  description: string;
  status: 'Open' | 'In Progress' | 'Resolved';
  priority: 'Low' | 'Medium' | 'High';
  tag: 'Bug' | 'Feature' | 'Enhancement';
  createdAt?: string;
  updatedAt?: string;
};

type ApiResponse<T> = {
  success: boolean;
  data?: T;
  error?: string;
};

type ListParams = {
  status?: 'Open' | 'In Progress' | 'Resolved';
  priority?: 'Low' | 'Medium' | 'High';
  tag?: 'Bug' | 'Feature' | 'Enhancement';
  q?: string;
};

// Create a typed axios instance
const api: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000',
  headers: { 'Content-Type': 'application/json' },
});

// Generic fetch with error wrapping
async function fetchWrapper<T>(promise: Promise<ApiResponse<T>>): Promise<{
  success: boolean;
  data?: T;
  error?: string;
}> {
  try {
    const response = await promise;
    return { success: response.success, data: response.data, error: response.error };
  } catch (err: unknown) {
    const axiosErr = err as AxiosError;
    return {
      success: false,
      error: axiosErr.response?.data?.error || axiosErr.message || 'Request failed',
    };
  }
}

// LIST — GET /issues?status=&priority=&tag=&q=
export async function listIssues(params: ListParams = {}): Promise<ApiResponse<Issue[]>> {
  const query = new URLSearchParams();
  if (params.status) query.append('status', params.status);
  if (params.priority) query.append('priority', params.priority);
  if (params.tag) query.append('tag', params.tag);
  if (params.q) query.append('q', params.q);

  return fetchWrapper<Issue[]>(api.get(`/issues?${query.toString()}`));
}

// CREATE — POST /issues
export async function createIssue(issue: {
  title: string;
  description?: string;
  status?: 'Open' | 'In Progress' | 'Resolved';
  priority?: 'Low' | 'Medium' | 'High';
  tag?: 'Bug' | 'Feature' | 'Enhancement';
}): Promise<ApiResponse<Issue>> {
  return fetchWrapper<Issue>(api.post('/issues', issue));
}

// UPDATE — PUT /issues/:id
export async function updateIssue(id: string, issue: Partial<Issue>): Promise<ApiResponse<Issue>> {
  return fetchWrapper<Issue>(api.put(`/issues/${id}`, issue));
}

// DELETE — DELETE /issues/:id
export async function deleteIssue(id: string): Promise<ApiResponse<void>> {
  return fetchWrapper<void>(api.delete(`/issues/${id}`));
}

// SEARCH — GET /issues?q=
export async function searchIssues(q: string): Promise<ApiResponse<Issue[]>> {
  return fetchWrapper<Issue[]>(api.get(`/issues?q=${encodeURIComponent(q)}`));
}

export default api;
