const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

async function request(path, options = {}) {
  const token = localStorage.getItem('token');
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
    body: options.body ? options.body : undefined,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || 'Request failed');
  }

  return data;
}

export async function getCourses() {
  return request('/courses');
}

export async function getCourse(id) {
  return request(`/courses/${id}`);
}

export async function createCourse(payload) {
  return request('/courses', { method: 'POST', body: JSON.stringify(payload) });
}

export async function updateCourse(id, payload) {
  return request(`/courses/${id}`, { method: 'PUT', body: JSON.stringify(payload) });
}

export async function getSections(courseId) {
  return request(`/sections/course/${courseId}`);
}

export async function createSection(payload) {
  return request('/sections', { method: 'POST', body: JSON.stringify(payload) });
}

export async function createLesson(payload) {
  return request('/lessons', { method: 'POST', body: JSON.stringify(payload) });
}

export async function getLessons(sectionId) {
  return request(`/lessons/section/${sectionId}`);
}

export async function getReviews(courseId) {
  return request(`/reviews/course/${courseId}`);
}

export async function getProgress(courseId) {
  return request(`/progress/${courseId}`);
}

export async function updateProgress(payload) {
  return request('/progress', { method: 'POST', body: JSON.stringify(payload) });
}

export async function loginUser(payload) {
  return request('/auth/login', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function registerUser(payload) {
  return request('/auth/register', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function createPayment(payload) {
  return request('/payments', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function createEnrollment(payload) {
  return request('/enrollments', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}
