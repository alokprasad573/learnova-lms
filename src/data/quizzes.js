// Mock quizzes data for Learnova LMS

export const mockQuizzes = [
  {
    id: 'q1',
    title: 'JavaScript Fundamentals Quiz',
    courseId: 'c1',
    courseName: 'Full Stack Web Development',
    description: 'Test your knowledge of JavaScript basics including variables, functions, arrays, and modern ES6+ features.',
    instructions: 'Read each question carefully before answering. You have 30 minutes to complete this quiz. You can navigate between questions and mark them for review.',
    timeLimit: 30, // minutes
    totalQuestions: 10,
    passingScore: 70,
    attempts: 3,
    dueDate: '2024-12-20',
    status: 'pending', // pending, completed, failed
    highScore: null,
    questions: [
      {
        id: 'qq1',
        question: 'Which of the following is NOT a valid way to declare a variable in modern JavaScript?',
        options: [
          'const name = "John"',
          'let age = 25',
          'var city = "NYC"',
          'string country = "USA"',
        ],
        correctAnswer: 3,
        explanation: 'In JavaScript, variables are declared using `const`, `let`, or `var`. TypeScript-style type declarations like `string country` are not valid JavaScript syntax.',
      },
      {
        id: 'qq2',
        question: 'What will `typeof null` return in JavaScript?',
        options: ['null', 'undefined', 'object', 'string'],
        correctAnswer: 2,
        explanation: '`typeof null` returns "object" — this is a well-known quirk/bug in JavaScript that has been kept for backward compatibility.',
      },
      {
        id: 'qq3',
        question: 'Which array method creates a new array with the results of calling a function on every element?',
        options: ['filter()', 'forEach()', 'map()', 'reduce()'],
        correctAnswer: 2,
        explanation: '`map()` creates a new array by calling the provided function on every element of the original array.',
      },
      {
        id: 'qq4',
        question: 'What is the output of `console.log(0.1 + 0.2 === 0.3)` in JavaScript?',
        options: ['true', 'false', 'undefined', 'NaN'],
        correctAnswer: 1,
        explanation: 'Due to floating-point precision issues, `0.1 + 0.2` equals `0.30000000000000004` in JavaScript, not `0.3`. So the comparison returns `false`.',
      },
      {
        id: 'qq5',
        question: 'Which ES6 feature allows you to extract values from arrays or objects into variables?',
        options: ['Spread operator', 'Destructuring', 'Template literals', 'Arrow functions'],
        correctAnswer: 1,
        explanation: 'Destructuring assignment allows unpacking values from arrays or properties from objects into distinct variables.',
      },
      {
        id: 'qq6',
        question: 'What does the `async` keyword do when placed before a function?',
        options: [
          'Makes the function run faster',
          'Makes the function always return a Promise',
          'Prevents the function from throwing errors',
          'Runs the function in a separate thread',
        ],
        correctAnswer: 1,
        explanation: 'The `async` keyword makes a function automatically return a Promise, and allows the use of `await` inside it.',
      },
      {
        id: 'qq7',
        question: 'Which of the following correctly creates an arrow function that returns the square of a number?',
        options: [
          'const square = (n) => { n * n }',
          'const square = (n) => n * n',
          'const square = function(n) => n * n',
          'const square => (n) => n * n',
        ],
        correctAnswer: 1,
        explanation: 'Arrow functions with a single expression can omit the curly braces and `return` keyword: `const square = (n) => n * n`.',
      },
      {
        id: 'qq8',
        question: 'What is the difference between `==` and `===` in JavaScript?',
        options: [
          'There is no difference',
          '`==` checks value only, `===` checks value and type',
          '`===` checks value only, `==` checks value and type',
          '`==` is for numbers, `===` is for strings',
        ],
        correctAnswer: 1,
        explanation: '`==` performs type coercion before comparing, while `===` (strict equality) checks both value and type without coercion.',
      },
      {
        id: 'qq9',
        question: 'What does the spread operator (`...`) do when used with an array?',
        options: [
          'Deletes the array',
          'Creates a reference to the array',
          'Expands the array elements into individual arguments',
          'Sorts the array elements',
        ],
        correctAnswer: 2,
        explanation: 'The spread operator expands an array into individual elements, useful for copying arrays, combining them, or passing elements as function arguments.',
      },
      {
        id: 'qq10',
        question: 'Which method is used to add elements to the end of an array?',
        options: ['unshift()', 'shift()', 'push()', 'pop()'],
        correctAnswer: 2,
        explanation: '`push()` adds one or more elements to the end of an array and returns the new length.',
      },
    ],
  },
  {
    id: 'q2',
    title: 'React Hooks Assessment',
    courseId: 'c5',
    courseName: 'React Masterclass',
    description: 'Assess your understanding of React hooks including useState, useEffect, useContext, and custom hooks.',
    instructions: 'This quiz has 8 questions covering React hooks concepts. Take your time to think through each question. You have 25 minutes.',
    timeLimit: 25,
    totalQuestions: 8,
    passingScore: 75,
    attempts: 2,
    dueDate: '2024-12-25',
    status: 'completed',
    highScore: 87,
    questions: [
      {
        id: 'qq1',
        question: 'What is the correct way to initialize state with useState?',
        options: [
          'const state = useState(initialValue)',
          'const [state, setState] = useState(initialValue)',
          'const {state, setState} = useState(initialValue)',
          'useState(state, initialValue)',
        ],
        correctAnswer: 1,
        explanation: 'useState returns an array with two elements: the current state value and a function to update it. Array destructuring is the standard way to use it.',
      },
      {
        id: 'qq2',
        question: 'When does useEffect run if given an empty dependency array `[]`?',
        options: [
          'On every render',
          'Only on the first render',
          'Only when state changes',
          'Never',
        ],
        correctAnswer: 1,
        explanation: 'An empty dependency array tells React to run the effect only once, after the initial render — equivalent to componentDidMount.',
      },
    ],
  },
  {
    id: 'q3',
    title: 'Python for Data Science Final Quiz',
    courseId: 'c2',
    courseName: 'Data Science with Python',
    description: 'Comprehensive quiz covering Python data structures, Pandas operations, and NumPy fundamentals.',
    instructions: 'You have 45 minutes to complete this 15-question quiz. A score of 70% or higher is required to pass.',
    timeLimit: 45,
    totalQuestions: 15,
    passingScore: 70,
    attempts: 3,
    dueDate: '2024-12-30',
    status: 'pending',
    highScore: null,
    questions: [],
  },
];

export const getQuizById = (id) => {
  return mockQuizzes.find(q => q.id === id) || null;
};

export const getQuizzesByCourse = (courseId) => {
  return mockQuizzes.filter(q => q.courseId === courseId);
};
