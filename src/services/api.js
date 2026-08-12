/**
 * Learnova API Service Layer
 *
 * This service layer is designed to be easily replaced with real API calls
 * when a Node.js/Express/MongoDB backend is integrated.
 *
 * Currently uses mock data — replace each function body with an actual
 * fetch/axios call to the corresponding REST endpoint.
 */

const BASE_URL = import.meta.env.VITE_API_URL || '/api';

// ─── Utilities ──────────────────────────────────────────────────────────────

const delay = (ms = 600) => new Promise((r) => setTimeout(r, ms));

/**
 * Generic API request wrapper — replace mock logic with:
 *   const res = await fetch(`${BASE_URL}${endpoint}`, options);
 *   if (!res.ok) throw new Error(await res.text());
 *   return res.json();
 */
// eslint-disable-next-line no-unused-vars
const request = async (endpoint, options = {}) => {
  await delay();
  // Placeholder — implement real HTTP logic here
  return null;
};

// ─── Auth ────────────────────────────────────────────────────────────────────

export const authService = {
  /**
   * POST /auth/login
   */
  login: async (email, password) => {
    await delay(800);
    // TODO: return request('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) });
    const { getUser } = await import('../data/users');
    return getUser(email, password);
  },

  /**
   * POST /auth/register
   */
  register: async (userData) => {
    await delay(1000);
    // TODO: return request('/auth/register', { method: 'POST', body: JSON.stringify(userData) });
    return { ...userData, id: 'u_new', role: userData.role || 'student' };
  },

  /**
   * POST /auth/forgot-password
   */
  forgotPassword: async (email) => {
    await delay(800);
    // TODO: return request('/auth/forgot-password', { method: 'POST', body: JSON.stringify({ email }) });
    return { success: true, message: 'Password reset email sent.' };
  },

  /**
   * POST /auth/logout
   */
  logout: async () => {
    await delay(300);
    // TODO: return request('/auth/logout', { method: 'POST' });
    return { success: true };
  },
};

// ─── Users ───────────────────────────────────────────────────────────────────

export const userService = {
  /** GET /users */
  getAll: async () => {
    await delay();
    const { mockUsers } = await import('../data/users');
    return mockUsers;
  },

  /** GET /users/:id */
  getById: async (id) => {
    await delay();
    const { getUserById } = await import('../data/users');
    return getUserById(id);
  },

  /** PUT /users/:id */
  update: async (id, data) => {
    await delay(600);
    return { id, ...data };
  },

  /** DELETE /users/:id */
  delete: async (id) => {
    await delay(500);
    return { success: true, id };
  },

  /** GET /users/students */
  getStudents: async () => {
    await delay();
    const { getStudents } = await import('../data/users');
    return getStudents();
  },

  /** GET /users/instructors */
  getInstructors: async () => {
    await delay();
    const { getInstructors } = await import('../data/users');
    return getInstructors();
  },
};

// ─── Courses ─────────────────────────────────────────────────────────────────

export const courseService = {
  /** GET /courses */
  getAll: async () => {
    await delay();
    const { mockCourses } = await import('../data/courses');
    return mockCourses;
  },

  /** GET /courses/:id */
  getById: async (id) => {
    await delay();
    const { getCourseById } = await import('../data/courses');
    return getCourseById(id);
  },

  /** GET /courses?instructorId=:id */
  getByInstructor: async (instructorId) => {
    await delay();
    const { getCoursesByInstructor } = await import('../data/courses');
    return getCoursesByInstructor(instructorId);
  },

  /** POST /courses */
  create: async (data) => {
    await delay(800);
    return { id: `c_new_${Date.now()}`, ...data, isPublished: false, createdAt: new Date().toISOString() };
  },

  /** PUT /courses/:id */
  update: async (id, data) => {
    await delay(600);
    return { id, ...data };
  },

  /** DELETE /courses/:id */
  delete: async (id) => {
    await delay(500);
    return { success: true, id };
  },

  /** POST /courses/:id/enroll */
  enroll: async (courseId, userId) => {
    await delay(600);
    return { success: true, courseId, userId };
  },
};

// ─── Lessons ─────────────────────────────────────────────────────────────────

export const lessonService = {
  /** GET /lessons/:id */
  getById: async (courseId, lessonId) => {
    await delay();
    const { getCourseById } = await import('../data/courses');
    const course = getCourseById(courseId);
    if (!course) return null;
    for (const mod of course.modules) {
      const lesson = mod.lessons?.find((l) => l.id === lessonId);
      if (lesson) return { ...lesson, courseId, moduleTitle: mod.title };
    }
    return null;
  },

  /** POST /lessons/:id/complete */
  markComplete: async (courseId, lessonId) => {
    await delay(400);
    return { success: true, courseId, lessonId };
  },
};

// ─── Quizzes ─────────────────────────────────────────────────────────────────

export const quizService = {
  /** GET /quizzes */
  getAll: async () => {
    await delay();
    const { mockQuizzes } = await import('../data/quizzes');
    return mockQuizzes;
  },

  /** GET /quizzes/:id */
  getById: async (id) => {
    await delay();
    const { getQuizById } = await import('../data/quizzes');
    return getQuizById(id);
  },

  /** POST /quizzes/:id/submit */
  submit: async (quizId, answers) => {
    await delay(800);
    const { getQuizById } = await import('../data/quizzes');
    const quiz = getQuizById(quizId);
    if (!quiz) throw new Error('Quiz not found');
    let correct = 0;
    const results = quiz.questions.map((q, i) => {
      const isCorrect = answers[i] === q.correctAnswer;
      if (isCorrect) correct++;
      return { questionId: q.id, selected: answers[i], correct: isCorrect, explanation: q.explanation };
    });
    const score = Math.round((correct / quiz.questions.length) * 100);
    return {
      quizId,
      score,
      correct,
      incorrect: quiz.questions.length - correct,
      total: quiz.questions.length,
      passed: score >= quiz.passingScore,
      results,
    };
  },
};

// ─── Assignments ──────────────────────────────────────────────────────────────

export const assignmentService = {
  /** GET /assignments */
  getAll: async () => {
    await delay();
    const { mockAssignments } = await import('../data/assignments');
    return mockAssignments;
  },

  /** GET /assignments/:id */
  getById: async (id) => {
    await delay();
    const { getAssignmentById } = await import('../data/assignments');
    return getAssignmentById(id);
  },

  /** POST /assignments/:id/submit */
  submit: async (assignmentId, submissionData) => {
    await delay(800);
    return { success: true, assignmentId, submittedAt: new Date().toISOString(), ...submissionData };
  },
};

// ─── Certificates ─────────────────────────────────────────────────────────────

export const certificateService = {
  /** GET /certificates?userId=:id */
  getByUser: async (userId) => {
    await delay();
    const { mockCertificates } = await import('../data/dashboard');
    return mockCertificates;
  },
};

// ─── Analytics ────────────────────────────────────────────────────────────────

export const analyticsService = {
  /** GET /analytics/instructor/:id */
  getInstructor: async (instructorId) => {
    await delay();
    const { instructorDashboardData } = await import('../data/dashboard');
    return instructorDashboardData;
  },

  /** GET /analytics/admin */
  getAdmin: async () => {
    await delay();
    const { adminDashboardData } = await import('../data/dashboard');
    return adminDashboardData;
  },

  /** GET /analytics/student/:id */
  getStudent: async (studentId) => {
    await delay();
    const { studentDashboardData } = await import('../data/dashboard');
    return studentDashboardData;
  },
};

// ─── Notifications ────────────────────────────────────────────────────────────

export const notificationService = {
  /** GET /notifications?userId=:id */
  getAll: async (userId) => {
    await delay(400);
    const { mockNotifications } = await import('../data/dashboard');
    return mockNotifications;
  },

  /** PUT /notifications/:id/read */
  markRead: async (id) => {
    await delay(200);
    return { success: true, id };
  },

  /** PUT /notifications/read-all */
  markAllRead: async () => {
    await delay(300);
    return { success: true };
  },
};
