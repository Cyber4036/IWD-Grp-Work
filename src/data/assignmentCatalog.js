export const SECTIONS = [
  {
    id: 'components',
    num: '01',
    title: 'Components',
    path: '/components',
    range: 'Q01–Q05',
    summary:
      'Functional components, parent-child prop passing, reusable UI primitives, and list rendering with .map().',
  },
  {
    id: 'events',
    num: '02',
    title: 'Events',
    path: '/events',
    range: 'Q06–Q10',
    summary:
      'Interactive state toggles, counters, hover events, form submission logging, and click-driven dropdown menus.',
  },
  {
    id: 'forms',
    num: '03',
    title: 'Forms Handling',
    path: '/forms',
    range: 'Q11–Q15',
    summary:
      'Login inputs, controlled single-field display, email/password validation, multi-step flows, and checkbox arrays.',
  },
  {
    id: 'routing',
    num: '04',
    title: 'Routing',
    path: '/routing',
    range: 'Q16–Q20',
    summary:
      'React Router navigation, URL parameters, active NavLink states, wildcard 404 fallback, and nested blog Outlet routes.',
  },
  {
    id: 'memo',
    num: '05',
    title: 'React.memo',
    path: '/memo',
    range: 'Q21–Q25',
    summary:
      'Preventing unnecessary child re-renders, memoizing lists and heavy computations, and isolating live timer state.',
  },
  {
    id: 'registration',
    num: '06',
    title: 'Registration Forms',
    path: '/registration',
    range: 'Q26–Q30',
    summary:
      'Five domain-specific accessible registration forms for lecturers, students, drivers, books, and academic modules.',
  },
];

export const QUESTIONS = [
  // Section 1: Components
  {
    number: 1,
    anchor: 'q1',
    sectionId: 'components',
    title: 'Welcome & Current Date',
    prompt:
      'Create a functional component that displays a welcome message and another component that displays the current date.',
    sourceFile: 'src/exercises/fundamentals/question1.jsx',
    href: '/components#q1',
  },
  {
    number: 2,
    anchor: 'q2',
    sectionId: 'components',
    title: 'Parent & Child Hobbies List',
    prompt:
      'Build a parent component with a list of hobbies and a child component that displays each hobby.',
    sourceFile: 'src/exercises/fundamentals/question2.jsx',
    href: '/components#q2',
  },
  {
    number: 3,
    anchor: 'q3',
    sectionId: 'components',
    title: 'Reusable Button Props',
    prompt:
      'Create a reusable button component with customizable text and color props.',
    sourceFile: 'src/exercises/fundamentals/question3.jsx',
    href: '/components#q3',
  },
  {
    number: 4,
    anchor: 'q4',
    sectionId: 'components',
    title: 'Profile Card Component',
    prompt:
      'Design a profile card component that accepts name, age, and email as props.',
    sourceFile: 'src/exercises/fundamentals/question4.jsx',
    href: '/components#q4',
  },
  {
    number: 5,
    anchor: 'q5',
    sectionId: 'components',
    title: 'Items List with .map()',
    prompt: 'Build a component to display a list of items using the .map() function.',
    sourceFile: 'src/exercises/fundamentals/question5.jsx',
    href: '/components#q5',
  },

  // Section 2: Events
  {
    number: 6,
    anchor: 'q6',
    sectionId: 'events',
    title: 'ON / OFF Toggle Button',
    prompt: 'Create a button that toggles between "ON" and "OFF" states when clicked.',
    sourceFile: 'src/exercises/fundamentals/question6.jsx',
    href: '/events#q6',
  },
  {
    number: 7,
    anchor: 'q7',
    sectionId: 'events',
    title: 'Increment / Decrement Counter',
    prompt: 'Build a counter component with increment and decrement buttons.',
    sourceFile: 'src/exercises/fundamentals/question7.jsx',
    href: '/events#q7',
  },
  {
    number: 8,
    anchor: 'q8',
    sectionId: 'events',
    title: 'Hover Color Box',
    prompt:
      'Create a component that changes the background color of a div when hovered over.',
    sourceFile: 'src/exercises/fundamentals/question8.jsx',
    href: '/events#q8',
  },
  {
    number: 9,
    anchor: 'q9',
    sectionId: 'events',
    title: 'Console-Logging Submit Form',
    prompt:
      "Build a form that logs the user's input to the console when the form is submitted.",
    sourceFile: 'src/exercises/fundamentals/question9.jsx',
    href: '/events#q9',
  },
  {
    number: 10,
    anchor: 'q10',
    sectionId: 'events',
    title: 'Click Dropdown Menu',
    prompt: 'Create a dropdown menu component that shows and hides options when clicked.',
    sourceFile: 'src/exercises/fundamentals/question10.jsx',
    href: '/events#q10',
  },

  // Section 3: Forms Handling
  {
    number: 11,
    anchor: 'q11',
    sectionId: 'forms',
    title: 'Simple Login Form',
    prompt: 'Create a simple login form with fields for username and password.',
    sourceFile: 'src/exercises/fundamentals/question11.jsx',
    href: '/forms#q11',
  },
  {
    number: 12,
    anchor: 'q12',
    sectionId: 'forms',
    title: 'Controlled Input Preview',
    prompt:
      'Build a controlled form with a single input field and display the entered value below the form.',
    sourceFile: 'src/exercises/fundamentals/question12.jsx',
    href: '/forms#q12',
  },
  {
    number: 13,
    anchor: 'q13',
    sectionId: 'forms',
    title: 'Email & Password Validation',
    prompt: 'Design a form with validation for email and password fields.',
    sourceFile: 'src/exercises/fundamentals/question13.jsx',
    href: '/forms#q13',
  },
  {
    number: 14,
    anchor: 'q14',
    sectionId: 'forms',
    title: 'Multi-Step Registration Flow',
    prompt:
      'Create a multi-step form where users can fill in details step-by-step (e.g., name, address, and payment information).',
    sourceFile: 'src/exercises/fundamentals/question14.jsx',
    href: '/forms#q14',
  },
  {
    number: 15,
    anchor: 'q15',
    sectionId: 'forms',
    title: 'Multiple Checkbox Selector',
    prompt:
      'Build a form with multiple checkbox inputs and display the selected options.',
    sourceFile: 'src/exercises/fundamentals/question15.jsx',
    href: '/forms#q15',
  },

  // Section 4: Routing
  {
    number: 16,
    anchor: 'q16',
    sectionId: 'routing',
    title: 'Basic 3-Page Router',
    prompt: 'Set up a basic React Router with three pages: Home, About, and Contact.',
    sourceFile: 'src/exercises/routing/Home.jsx (+ About, Contact)',
    href: '/routing',
  },
  {
    number: 17,
    anchor: 'q17',
    sectionId: 'routing',
    title: 'Product Details URL Parameter',
    prompt:
      'Create a route for a product details page that accepts a product ID as a URL parameter.',
    sourceFile: 'src/exercises/routing/Products.jsx',
    href: '/routing/products',
  },
  {
    number: 18,
    anchor: 'q18',
    sectionId: 'routing',
    title: 'React Router Navigation Bar',
    prompt: 'Build a navigation bar with links to different routes using React Router.',
    sourceFile: 'src/exercises/routing/Navbar.jsx',
    href: '/routing',
  },
  {
    number: 19,
    anchor: 'q19',
    sectionId: 'routing',
    title: '404 Not Found Page',
    prompt:
      'Create a "Not Found" page that displays when a user navigates to an undefined route.',
    sourceFile: 'src/exercises/routing/NotFound.jsx',
    href: '/routing/undefined-route-demo',
  },
  {
    number: 20,
    anchor: 'q20',
    sectionId: 'routing',
    title: 'Nested Blog Routes',
    prompt:
      'Implement nested routes for a blog with a main blog page and individual post pages.',
    sourceFile: 'src/exercises/routing/Blog.jsx',
    href: '/routing/blog',
  },

  // Section 5: React.memo
  {
    number: 21,
    anchor: 'q21',
    sectionId: 'memo',
    title: 'Parent & Memoized Child',
    prompt:
      'Create a parent component that passes a property to a child component. Use React.memo to prevent the child component from re-rendering unnecessarily.',
    sourceFile: 'src/exercises/memo/Q_21.jsx',
    href: '/memo#q21',
  },
  {
    number: 22,
    anchor: 'q22',
    sectionId: 'memo',
    title: 'Counter with Memoized List',
    prompt:
      'Build a component that displays a counter. Use React.memo to optimize a list of unrelated items from re-rendering.',
    sourceFile: 'src/exercises/memo/Q_22.jsx',
    href: '/memo#q22',
  },
  {
    number: 23,
    anchor: 'q23',
    sectionId: 'memo',
    title: 'Heavy Calculation (React.memo)',
    prompt:
      'Create a "heavy calculation" component that uses React.memo to optimize performance.',
    sourceFile: 'src/exercises/memo/Q_23.jsx',
    href: '/memo#q23',
  },
  {
    number: 24,
    anchor: 'q24',
    sectionId: 'memo',
    title: 'Todo App with Memoized List',
    prompt:
      'Build a todo list app where the list component is memoized to prevent re-renders when the input changes.',
    sourceFile: 'src/exercises/memo/Q_24.jsx',
    href: '/memo#q24',
  },
  {
    number: 25,
    anchor: 'q25',
    sectionId: 'memo',
    title: 'Live Clock & Static UI Isolation',
    prompt:
      'Implement a component that shows live time updates but prevents unnecessary re-renders of static UI parts.',
    sourceFile: 'src/exercises/memo/Q_25.jsx',
    href: '/memo#q25',
  },

  // Section 6: Registration Forms
  {
    number: 26,
    anchor: 'q26',
    sectionId: 'registration',
    title: 'Registration Form for Lecturers',
    prompt:
      'Fields: Name, Email, Subject, Phone Number. Validate email format and numeric phone number.',
    sourceFile: 'src/exercises/registration/Q_26.jsx',
    href: '/registration#q26',
  },
  {
    number: 27,
    anchor: 'q27',
    sectionId: 'registration',
    title: 'Registration Form for Students',
    prompt:
      'Fields: First Name, Last Name, Email, Student ID, Date of Birth. Validate alphanumeric Student ID.',
    sourceFile: 'src/exercises/registration/Q_27.jsx',
    href: '/registration#q27',
  },
  {
    number: 28,
    anchor: 'q28',
    sectionId: 'registration',
    title: 'Registration Form for Drivers',
    prompt:
      'Fields: Name, License Number, Phone Number, Vehicle Type dropdown (car, truck, motorcycle, etc.).',
    sourceFile: 'src/exercises/registration/Q_28.jsx',
    href: '/registration#q28',
  },
  {
    number: 29,
    anchor: 'q29',
    sectionId: 'registration',
    title: 'Registration Form for Books',
    prompt:
      'Fields: Book Title, Author, ISBN, Published Year. Validate Published Year as a four-digit number.',
    sourceFile: 'src/exercises/registration/Q_29.jsx',
    href: '/registration#q29',
  },
  {
    number: 30,
    anchor: 'q30',
    sectionId: 'registration',
    title: 'Registration Form for Modules',
    prompt:
      'Fields: Module Name, Module Code, Description, Credits. Ensure Credits accepts only numeric values and is required.',
    sourceFile: 'src/exercises/registration/Q_30.jsx',
    href: '/registration#q30',
  },
];

export function formatQ(number) {
  return `Q${String(number).padStart(2, '0')}`;
}
