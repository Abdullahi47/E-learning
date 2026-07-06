import axios from 'axios';
import courses from '../data/courses.json';

const delay = (ms = 450) => new Promise((resolve) => setTimeout(resolve, ms));

const api = axios.create({
  baseURL: '/api',
  timeout: 5000,
});

export async function getCourses() {
  await delay();
  const response = await api.get('/courses', {
    adapter: async (config) => ({
      data: courses,
      status: 200,
      statusText: 'OK',
      headers: {},
      config,
      request: {},
    }),
  });
  return response.data;
}

export async function getCourseById(id) {
  const allCourses = await getCourses();
  const course = allCourses.find((item) => item.id === Number(id));
  if (!course) {
    throw new Error('Course not found');
  }
  return course;
}
