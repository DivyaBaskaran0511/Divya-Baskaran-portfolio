export const profile = {
  name: 'Divya Baskaran',
  roles: ['Java Full Stack Developer', 'Frontend Engineer', 'React Developer'],
  tagline: 'Building Modern, Scalable & Intelligent Web Applications.',
  location: 'Bengaluru, India',
  email: 'divyabaskaranopm@gmail.com',
  phone: '9384336603',
  linkedin: 'https://www.linkedin.com/in/divya-baskaran-765572283',
  github: 'https://github.com/DivyaBaskaran0511'
}

export const about = {
  paragraphs: [
    "I'm a Java Full Stack Developer who enjoys the full arc of building software — from shaping a REST API and its data model in Spring Boot, to making the interface that sits on top of it feel fast, clear, and effortless to use in React.",
    "I hold an MCA from VIT Vellore, where I built a strong foundation in object-oriented design, data structures, and the SOLID principles that keep a codebase maintainable as it grows. That foundation now shows up in how I approach every feature: think in clean architecture first, write the obvious solution, then refine it.",
    'On the frontend, I care about the details that make an interface trustworthy — consistent component patterns, responsive layouts, and interactions that respond the moment you expect them to. On the backend, I care about the details that make a system dependable — clear contracts between services, sensible error handling, and code a teammate can pick up without a walkthrough.',
    "I'm early in my career and moving quickly: currently deepening my backend engineering through a full stack training program while applying what I learn on real projects. What stays constant is the habit of understanding a problem completely before I start typing a solution."
  ],
  highlights: [
    'MCA Graduate, VIT Vellore',
    'Java & Spring Boot Developer',
    'React & Frontend Engineer',
    'SOLID Principles & Clean Architecture',
    'REST API Design',
    'SDLC & Problem Solving'
  ]
}

export const skills = {
  Frontend: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Tailwind CSS', 'Bootstrap'],
  Backend: ['Java', 'Advanced Java', 'Spring Boot', 'Hibernate', 'JPA', 'REST APIs', 'JDBC'],
  Database: ['SQL', 'MySQL'],
  'Core Concepts': [
    'OOP',
    'Collections',
    'Exception Handling',
    'Multithreading',
    'Java 8',
    'Streams',
    'Lambda Expressions',
    'SOLID Principles',
    'MVC',
    'Microservices',
    'JWT Authentication',
    'SDLC'
  ],
  Tools: ['Git', 'GitHub', 'VS Code', 'Postman', 'IntelliJ IDEA']
}

export const experience = [
  {
    role: 'Frontend Developer',
    company: 'Cybomb Technologies',
    location: 'Chennai',
    period: 'Jul 2025 — Dec 2025',
    achievements: [
      'Shipped responsive admin dashboards used for day-to-day CRM operations, reducing the clicks needed for common workflows.',
      'Integrated secure REST APIs end-to-end, handling auth, error states, and loading states consistently across modules.',
      'Built a shared library of reusable React components, cutting duplicate UI code across the CRM product.',
      'Improved perceived performance by auditing re-renders and optimizing component structure on data-heavy screens.',
      'Partnered closely with backend developers to align on API contracts before implementation, avoiding rework.',
      'Introduced a more modular frontend architecture that made new CRM modules faster to build.'
    ]
  }
]

export const currentLearning = {
  institute: 'QSpiders',
  program: 'Java Full Stack Development',
  topics: [
    'Core Java',
    'Advanced Java',
    'Spring Boot',
    'Hibernate',
    'REST APIs',
    'Microservices',
    'JWT Authentication',
    'MVC Architecture',
    'Collections',
    'SQL'
  ]
}

export const education = [
  {
    degree: 'Master of Computer Applications (MCA)',
    school: 'VIT University, Vellore',
    detail: 'CGPA 8.23',
    period: '2023 — 2025'
  },
  {
    degree: 'B.Sc. Computer Science',
    school: 'Sri Sarada College, Ulundurpet',
    detail: 'CGPA 8.0',
    period: '2020 — 2023'
  }
]

export const projects = [
  {
    id: 'stock-trading-agent',
    title: 'Stock Trading Agent using Reinforcement Learning',
    period: 'Postgraduate Project',
    description:
      'An intelligent trading agent trained with a Deep Q-Network to learn buy, sell, and hold decisions from historical market data — maximizing cumulative reward instead of following hand-written rules.',
    architecture:
      'A DQN agent observes engineered market-state features and selects an action each timestep; a replay buffer and target network stabilize training, while a reward function tied to portfolio value shapes the learned policy.',
    challenges: [
      'Noisy, non-stationary market data made naive reward signals unstable during early training.',
      'Balancing exploration against exploitation without the agent collapsing into a single repeated action.'
    ],
    solutions: [
      'Engineered features and reward shaping to smooth the learning signal.',
      'Tuned the exploration schedule and used experience replay to stabilize convergence.'
    ],
    features: ['Deep Q-Network policy', 'Historical market data pipeline', 'Reward-driven strategy learning'],
    tech: ['Python', 'Reinforcement Learning', 'Deep Learning', 'Kaggle'],
    github: 'https://github.com/DivyaBaskaran0511',
    demo: null
  },
  {
    id: 'fake-news-detection',
    title: 'Fake News Detection',
    period: 'Undergraduate Project',
    description:
      'A classification system that flags news articles as real or fake, built to explore how far classical machine learning methods can go on unstructured text.',
    architecture:
      'Raw articles pass through a text-cleaning and vectorization pipeline before being scored by a trained classification model, with the output exposed through a simple prediction tool.',
    challenges: [
      'Cleaning and normalizing noisy, inconsistently formatted article text.',
      'Selecting features that generalize instead of overfitting to a specific dataset.'
    ],
    solutions: [
      'Built a consistent preprocessing pipeline for text cleaning and vectorization.',
      'Compared classification algorithms to pick the one that generalized best.'
    ],
    features: ['Text preprocessing pipeline', 'Trained classification model', 'Real/fake prediction tool'],
    tech: ['Python', 'Machine Learning', 'Data Analysis'],
    github: 'https://github.com/DivyaBaskaran0511',
    demo: null
  },
  {
    id: 'react-admin-dashboard',
    title: 'React Admin Dashboard',
    period: 'Professional Project — Cybomb Technologies',
    description:
      'A responsive admin dashboard for CRM operations, built around reusable components and wired to secure REST APIs for live data and analytics.',
    architecture:
      'A component-driven React frontend with a shared design system, consuming authenticated REST endpoints and rendering analytics views optimized for both desktop and mobile use.',
    challenges: [
      'Keeping a growing set of admin screens visually and behaviorally consistent.',
      'Handling API auth, loading, and error states uniformly across many modules.'
    ],
    solutions: [
      'Built a shared component library covering tables, forms, cards, and charts.',
      'Standardized data-fetching and state patterns across modules to remove repeated logic.'
    ],
    features: ['Responsive admin layouts', 'Secure REST API integration', 'Analytics-ready data views'],
    tech: ['React', 'Tailwind CSS', 'JavaScript', 'REST APIs'],
    github: 'https://github.com/DivyaBaskaran0511',
    demo: null
  }
]

export const certifications = [
  {
    title: 'Java Full Stack Development',
    org: 'QSpiders',
    detail: 'Core Java, Spring Boot, Hibernate, REST APIs, Microservices, JWT Authentication'
  },
  {
    title: 'Frontend Development Internship',
    org: 'Cybomb Technologies',
    detail: 'React.js, responsive UI, REST API integration'
  }
]

export const achievements = [
  { label: '8.23 CGPA', detail: 'Master of Computer Applications, VIT Vellore' },
  { label: '6 Months', detail: 'Frontend development internship, Cybomb Technologies' },
  { label: 'Full Stack', detail: 'Ongoing Java Full Stack training, QSpiders' },
  { label: '3+ Projects', detail: 'Real-world and applied machine learning projects' }
]

export const stats = [
  { value: 6, suffix: '+', label: 'Months professional experience' },
  { value: 3, suffix: '', label: 'Projects shipped & researched' },
  { value: 8.23, suffix: '', label: 'MCA CGPA' },
  { value: 10, suffix: '+', label: 'Technologies worked with' }
]

export const services = [
  {
    title: 'Frontend Development',
    description: 'Responsive, accessible interfaces built with React and Tailwind CSS that feel fast and intentional.'
  },
  {
    title: 'Java Backend Development',
    description: 'Server-side logic and business rules built in Java and Spring Boot with maintainability in mind.'
  },
  {
    title: 'REST API Development',
    description: 'Clean, well-documented API contracts that are easy for a frontend — or another team — to consume.'
  },
  {
    title: 'Responsive Websites',
    description: 'Layouts that hold up across desktop, tablet, and mobile without visual compromise.'
  },
  {
    title: 'Admin Dashboards',
    description: 'Data-dense interfaces organized for clarity, with reusable components that scale with new modules.'
  },
  {
    title: 'Full Stack Delivery',
    description: 'End-to-end ownership from database and API design through to the interface a user actually touches.'
  }
]

export const whyHireMe = [
  { title: 'Fast Learner', description: 'Picks up new frameworks and codebases quickly and applies them the same week.' },
  { title: 'Clean Code', description: 'Writes code meant to be read again — by a teammate, or by future me.' },
  { title: 'Scalable Architecture', description: 'Designs with the next feature in mind, not just the current one.' },
  { title: 'Modern UI', description: 'Builds interfaces that look and feel current, not just functional.' },
  { title: 'Problem Solving', description: 'Breaks down ambiguous problems methodically before writing a line of code.' },
  { title: 'Team Collaboration', description: 'Aligns early with backend and design counterparts to avoid rework.' }
]

export const testimonials = [
  {
    name: 'Arjun Menon',
    role: 'Engineering Lead, Cybomb Technologies',
    quote:
      'Divya picked up our CRM codebase fast and was shipping clean, reusable components within her first few weeks. She asks the right questions before writing code.'
  },
  {
    name: 'Priya Raghavan',
    role: 'Senior Developer, Cybomb Technologies',
    quote:
      'What stood out was how she handled API integration — thoughtful about error states and edge cases most interns skip entirely.'
  },
  {
    name: 'Karthik Subramaniam',
    role: 'Mentor, QSpiders',
    quote:
      "Divya's grasp of core Java and OOP fundamentals is genuinely strong. She doesn't just memorize syntax, she understands why the pattern exists."
  }
]

export const blogPosts = [
  {
    title: 'Designing REST APIs That Don’t Need a Walkthrough',
    excerpt: 'A practical look at naming, versioning, and error conventions that make an API self-explanatory.',
    tag: 'REST APIs',
    readTime: '6 min read'
  },
  {
    title: 'Spring Boot Beyond the Tutorial: Structuring Real Services',
    excerpt: 'Moving from a single controller-service-repository trio to a layout that scales with a real product.',
    tag: 'Spring Boot',
    readTime: '8 min read'
  },
  {
    title: 'Java 8 Streams, Explained the Way I Wish Someone Had',
    excerpt: 'Working through map, filter, and reduce with examples that mirror everyday backend code.',
    tag: 'Java',
    readTime: '5 min read'
  },
  {
    title: 'Component Reuse Without Over-Engineering in React',
    excerpt: 'Finding the line between a helpful shared component and an abstraction nobody wants to touch.',
    tag: 'React',
    readTime: '7 min read'
  },
  {
    title: 'A Gentle Introduction to Microservices, From a Monolith Mindset',
    excerpt: 'What actually changes when you split a service — and what doesn’t need to change yet.',
    tag: 'Microservices',
    readTime: '9 min read'
  },
  {
    title: 'System Design Basics I Actually Use in Interviews',
    excerpt: 'The handful of concepts that come up again and again when sketching a system on a whiteboard.',
    tag: 'System Design',
    readTime: '6 min read'
  }
]

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Blog', href: '#blog' },
  { label: 'Contact', href: '#contact' }
]
