// src/pages/MernStack.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Clock, ExternalLink, PlayCircle, Terminal, Layers } from 'lucide-react';

const syllabusData = [
  { week: "Week 1", title: "Introduction to JavaScript Basics", days: [
    "Day 1: Introduction to JavaScript: Fundamentals, syntax, variables, data types, basic operations",
    "Day 2: Control Structures: Loops (for, while), conditionals (if, else if, else), flow control",
    "Day 3: Functions and Scope: Function declaration/expression, arrow functions, scope, hoisting",
    "Day 4: Objects and Arrays: Object/array methods, initialization, manipulation, iteration",
    "Day 5: DOM Manipulation: Document Object Model, selecting elements, dynamic content & styles"
  ]},
  { week: "Week 2", title: "Advanced JavaScript Concepts", days: [
    "Day 6: Event Handling: Click, submit, keyboard events, event delegation",
    "Day 7: Advanced Functions: Higher-order functions, callbacks, closures",
    "Day 8: Asynchronous JavaScript: Promises, async/await, handling async operations",
    "Day 9: Error Handling: try/catch, throw, custom errors",
    "Day 10: ES6+ Features: let/const, template literals, destructuring, spread/rest, modules"
  ]},
  { week: "Week 3", title: "Introduction to Node.js", days: [
    "Day 11: Introduction to Node.js: Architecture, event loop, setting up environment",
    "Day 12: Node.js Modules: Built-in, custom modules, npm package management",
    "Day 13: File System Module: Reading/writing/manipulating files",
    "Day 14: HTTP Module: Creating servers, handling requests/responses",
    "Day 15: Introduction to Express.js: Setup server, routes, middleware basics"
  ]},
  { week: "Week 4", title: "Working with Express.js", days: [
    "Day 16: Express.js Routing: HTTP methods, dynamic routes, route parameters",
    "Day 17: Middleware in Express.js: Logging, authentication, error handling middleware",
    "Day 18: Templating Engines: EJS, Handlebars for dynamic views",
    "Day 19: RESTful APIs: Building complete REST APIs with Express",
    "Day 20: Project Day: Build a complete RESTful API (Todo/Blog App)"
  ]},
  { week: "Week 5", title: "Database Integration (MongoDB)", days: [
    "Day 21: Getting started with MongoDB: Setup, document model, CRUD in Mongo Shell",
    "Day 22: Performing CRUD Operations: Insert, find, update, delete in MongoDB",
    "Day 23: Mongoose.js: Schemas, models, validation",
    "Day 24: Advanced Mongoose Features: Population, middleware, virtuals",
    "Day 25: Integrating with Express.js: Full MERN connection (MongoDB + Express)"
  ]},
  { week: "Week 6", title: "Front-End Frameworks (React.js)", days: [
    "Day 26: Introduction to React.js: Setup, JSX, components, Virtual DOM",
    "Day 27: React Components: Functional vs Class, props, state, hooks",
    "Day 28: Component Lifecycle: useEffect, cleanup, class lifecycle methods",
    "Day 29: Handling Events in React: Forms, controlled components, submissions",
    "Day 30: Project Day: Build a complete React app (e.g., Task Manager)"
  ]},
  { week: "Week 7", title: "State Management with Redux", days: [
    "Day 31: State Management with Redux: Store, actions, reducers, principles",
    "Day 32: Actions and Reducers: Action creators, pure reducers, combineReducers",
    "Day 33: Middleware in Redux: Redux Thunk/Saga for async actions",
    "Day 34: Integrating with React: react-redux, Provider, connect/useSelector",
    "Day 35: Advanced Redux Patterns: Normalization, reselect, middleware chains"
  ]},
  { week: "Week 8", title: "Authentication and Security", days: [
    "Day 36: Authentication Fundamentals: Session vs Token-based auth",
    "Day 37: Implementing JWT: Sign, verify, protect routes",
    "Day 38: OAuth and Third-Party Authentication: Google, Facebook login",
    "Day 39: Security Best Practices: CORS, rate limiting, helmet, input validation",
    "Day 40: Project Day: Add full authentication to MERN app"
  ]},
  { week: "Week 9", title: "Advanced Node.js and Express.js", days: [
    "Day 41: Advanced Node.js Concepts: Streams, buffers, worker threads",
    "Day 42: Performance Optimization: Clustering, caching, memory management",
    "Day 43: Testing and Debugging: Mocha, Chai, Jest, Supertest",
    "Day 44: Advanced Express.js: Custom middleware, error handling, file uploads",
    "Day 45: Project Day: Build production-grade backend with testing"
  ]},
  { week: "Week 10", title: "Full-Stack Project Development", days: [
    "Day 46: Full Stack Project Planning: Architecture, database design, features",
    "Day 47: Back-end Development: Node.js + Express + MongoDB API",
    "Day 48: Front-end Development: React + Redux frontend",
    "Day 49: Integration and Testing: Connect frontend-backend, end-to-end testing",
    "Day 50: Project Work: Polish UI/UX, add features, deploy preview"
  ]},
  { week: "Week 11", title: "Deployment and DevOps", days: [
    "Day 51: Fundamentals of Deployment: Build process, environment variables",
    "Day 52: DevOps and CI/CD: GitHub Actions, automated testing & deploy",
    "Day 53: Cloud Services: Deploy on Render, Vercel, AWS, Heroku",
    "Day 54: Monitoring and Maintenance: Logging, error tracking, performance",
    "Day 55: Deployment Project: Live deploy full MERN app"
  ]},
  { week: "Week 12", title: "Final Project and Review", days: [
    "Day 56: Capstone Project Planning: E-commerce, Social Media, or SaaS app",
    "Day 57: Project Development: Start building capstone",
    "Day 58: Project Development: Continue with advanced features",
    "Day 59: Project Finalization: Testing, optimization, documentation",
    "Day 60: Project Presentation and Review: Live demo + certification"
  ]}
];

const referenceLinks = [
  "https://youtu.be/98BzS5Oz5E4?si=y1OHwZ8ZXGFoCiUA",
  "https://youtu.be/fSmp7Cv-c_0?si=XFRwBfbEzHNgnj6u",
  "https://youtu.be/9tn82yBrX90?si=TUHhcVmGJ7pwckFW"
];

export default function MernStack() {
  return (
    <>
      {/* HERO - YELLOW MERN THEME */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="bg-linear-to-br from-yellow-950 via-black to-amber-900 text-white py-24 text-center"
      >
        <h1 className="text-5xl md:text-5xl font-extrabold leading-tight">
          JAVASCRIPT FULLSTACK <br />
          <span className="text-yellow-400">(MERN / MEARN)</span>
        </h1>
        <p className="mt-6 text-xl md:text-2xl font-light opacity-90">
          Become a Professional MERN Stack Developer in Just 3 Months
        </p>
        <Layers className="w-28 h-28 mx-auto mt-8 text-yellow-400 animate-pulse" />
      </motion.section>

      {/* COURSE INFO */}
      <section className="py-16 bg-linear-to-b from-black to-gray-900 text-white">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">COURSE CONTENT / LESSON PLAN</h2>
          <p className="text-3xl font-bold text-yellow-400">Course Title: JavaScript Fullstack (MERN/MEARN)</p>
          <p className="text-xl mt-6 flex items-center justify-center gap-3">
            <Clock className="w-8 h-8 text-yellow-400" />
            Duration: <span className="font-bold text-yellow-400">3 Months</span>
          </p>
        </div>
      </section>

      {/* TRAINER */}
      <section className="py-16 bg-black">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="inline-flex flex-col md:flex-row items-center gap-8 bg-linear-to-r from-yellow-900 to-amber-800 text-white p-12 rounded-3xl shadow-2xl border-4 border-yellow-600"
          >
            <Terminal className="w-24 h-24 text-yellow-300" />
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-bold">Trainer Name</h3>
              <p className="text-4xl font-extrabold mt-2">Sir Usman Ali</p>
              <p className="text-lg opacity-90 mt-2">Senior MERN Stack Developer | 10+ Years | Built 50+ Live Projects</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SYLLABUS */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-6 space-y-14">
          {syllabusData.map((week, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="bg-linear-to-r from-gray-800 to-black rounded-3xl shadow-2xl overflow-hidden border-2 border-yellow-900 hover:border-yellow-500 transition-all"
            >
              <div className="bg-linear-to-r from-yellow-800 to-amber-700 text-white p-8">
                <h3 className="text-3xl font-extrabold">{week.week}</h3>
                <h4 className="text-2xl font-bold mt-2">{week.title}</h4>
              </div>
              <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                {week.days.map((day, i) => (
                  <div key={i} className="flex gap-5 bg-gray-800/70 p-6 rounded-2xl border border-yellow-900/50 hover:bg-yellow-950/40 hover:border-yellow-500 transition-all duration-300">
                    <Code2 className="w-8 h-8 text-yellow-400 shrink-0 mt-1" />
                    <div>
                      <span className="text-yellow-400 font-bold text-lg">{day.substring(0, day.indexOf(':'))}</span>
                      <p className="text-gray-200 leading-relaxed mt-1">
                        {day.substring(day.indexOf(':') + 1)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* REFERENCE LINKS */}
      <section className="py-20 bg-black">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-extrabold text-center mb-16 text-yellow-400">Reference Links</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {referenceLinks.map((link, i) => (
              <motion.a
                key={i}
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -10 }}
                className="bg-linear-to-br from-yellow-900 to-amber-800 text-white p-12 rounded-3xl shadow-2xl text-center hover:shadow-yellow-600/70 transition-all border-2 border-yellow-700"
              >
                <PlayCircle className="w-20 h-20 mx-auto mb-4" />
                <p className="font-bold text-xl">MERN Tutorial {i + 1}</p>
                <ExternalLink className="w-8 h-8 mx-auto mt-6" />
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-950 text-white py-16 text-center text-xl font-bold">
        <p>
          2024 © Copyright <span className="text-yellow-400">TECH-HUB</span>
          <br />
          And Design By <a href="https://jakba.com" className="text-yellow-400 hover:underline">Jakba.com</a>
        </p>
      </footer>
    </>
  );
}