// Mock assignments data for Learnova LMS

export const mockAssignments = [
  {
    id: 'a1',
    title: 'Build a Responsive Portfolio Website',
    courseId: 'c1',
    courseName: 'Full Stack Web Development',
    description: 'Create a fully responsive personal portfolio website that showcases your skills and projects. The website should demonstrate your knowledge of HTML, CSS, and JavaScript learned in this module.',
    instructions: `
**Assignment Requirements:**

1. **Header/Navigation**: Create a fixed navigation bar with smooth scroll links
2. **Hero Section**: Include your name, title, and a call-to-action button
3. **About Section**: Write a brief professional bio
4. **Projects Section**: Display at least 3 project cards with descriptions
5. **Skills Section**: Show your technical skills using visual indicators
6. **Contact Section**: Include a functional contact form
7. **Footer**: Add social media links and copyright

**Technical Requirements:**
- Must be fully responsive (mobile, tablet, desktop)
- Use CSS Grid or Flexbox for layouts
- Include CSS animations/transitions
- No frameworks allowed — pure HTML, CSS, JavaScript only
- Validate your HTML using W3C validator

**Submission:**
- Upload your project files as a ZIP
- Include the GitHub repository link in your submission notes
    `.trim(),
    dueDate: '2024-12-22',
    totalMarks: 100,
    status: 'pending',
    submissionStatus: null,
    grade: null,
    feedback: null,
    submittedAt: null,
    resources: [
      { name: 'Assignment Rubric', type: 'pdf', url: '#' },
      { name: 'Starter Files', type: 'zip', url: '#' },
      { name: 'Example Portfolio', type: 'link', url: '#' },
    ],
    submissions: [],
  },
  {
    id: 'a2',
    title: 'Data Exploration and Analysis Report',
    courseId: 'c2',
    courseName: 'Data Science with Python',
    description: 'Perform exploratory data analysis on a real-world dataset and create a comprehensive report with visualizations and insights.',
    instructions: `
**Assignment Requirements:**

1. **Dataset Selection**: Choose from the provided datasets (Titanic, Netflix Movies, or COVID Statistics)
2. **Data Cleaning**: Handle missing values, outliers, and data types
3. **Exploratory Analysis**: 
   - Compute descriptive statistics
   - Identify patterns and correlations
   - Create at least 8 different visualizations
4. **Insights Report**: Write a 500-word analysis of your findings
5. **Jupyter Notebook**: Submit a clean, well-documented notebook

**Grading Criteria:**
- Code quality and documentation (25%)
- Data cleaning thoroughness (20%)
- Quality of visualizations (25%)
- Depth of insights (30%)
    `.trim(),
    dueDate: '2024-12-18',
    totalMarks: 100,
    status: 'submitted',
    submissionStatus: 'submitted',
    grade: null,
    feedback: null,
    submittedAt: '2024-12-15T14:30:00Z',
    resources: [
      { name: 'Dataset Options', type: 'zip', url: '#' },
      { name: 'Analysis Guidelines', type: 'pdf', url: '#' },
    ],
    submissions: [
      {
        id: 'sub1',
        fileName: 'data_analysis_report.ipynb',
        fileSize: '2.4 MB',
        submittedAt: '2024-12-15T14:30:00Z',
        notes: 'I chose the Titanic dataset and analyzed survival factors.',
      },
    ],
  },
  {
    id: 'a3',
    title: 'UX Research and Wireframe Design',
    courseId: 'c3',
    courseName: 'UI/UX Design Fundamentals',
    description: 'Conduct user research for a mobile app concept, create user personas, and design wireframes.',
    instructions: `
**Assignment Requirements:**

1. **App Concept**: Choose a problem to solve with a mobile app
2. **User Research**: Conduct 3 user interviews (can be with friends/family)
3. **User Personas**: Create 2 detailed user personas based on research
4. **User Journey Map**: Map the primary user journey
5. **Wireframes**: Create low-fidelity wireframes for 5 core screens
6. **Figma Prototype**: Link screens with basic interactions

**Deliverables:**
- Research notes document (PDF)
- Figma file with personas, journey map, and wireframes
- 3-minute screen recording walking through your prototype
    `.trim(),
    dueDate: '2024-12-28',
    totalMarks: 100,
    status: 'graded',
    submissionStatus: 'graded',
    grade: 88,
    feedback: 'Excellent research methodology and well-thought-out personas. The wireframes are clear and the user flow is logical. Consider adding more detail to the error states in future iterations. Great work overall!',
    submittedAt: '2024-12-10T09:15:00Z',
    resources: [
      { name: 'Research Template', type: 'pdf', url: '#' },
      { name: 'Persona Template', type: 'figma', url: '#' },
    ],
    submissions: [
      {
        id: 'sub2',
        fileName: 'ux_research_wireframes.fig',
        fileSize: '5.8 MB',
        submittedAt: '2024-12-10T09:15:00Z',
        notes: 'Designed for a community gardening app. Research conducted with 3 urban gardeners.',
      },
    ],
  },
  {
    id: 'a4',
    title: 'Build a REST API with Express.js',
    courseId: 'c1',
    courseName: 'Full Stack Web Development',
    description: 'Design and implement a RESTful API for a simple task management application using Node.js and Express.',
    instructions: `
**Assignment Requirements:**

Build a complete REST API with the following endpoints:

**Tasks Resource:**
- GET /api/tasks — List all tasks (with pagination)
- POST /api/tasks — Create a new task
- GET /api/tasks/:id — Get a specific task
- PUT /api/tasks/:id — Update a task
- DELETE /api/tasks/:id — Delete a task

**Requirements:**
- Proper HTTP status codes
- Input validation and error handling
- Simple in-memory storage (no database required)
- API documentation (README or Postman collection)
- Unit tests for at least 5 endpoints
    `.trim(),
    dueDate: '2025-01-05',
    totalMarks: 100,
    status: 'pending',
    submissionStatus: null,
    grade: null,
    feedback: null,
    submittedAt: null,
    resources: [
      { name: 'API Design Guide', type: 'pdf', url: '#' },
      { name: 'Express Starter', type: 'zip', url: '#' },
    ],
    submissions: [],
  },
];

export const getAssignmentById = (id) => {
  return mockAssignments.find(a => a.id === id) || null;
};

export const getAssignmentsByCourse = (courseId) => {
  return mockAssignments.filter(a => a.courseId === courseId);
};
