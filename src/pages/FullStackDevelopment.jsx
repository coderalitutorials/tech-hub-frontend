import React from 'react';
import { motion } from 'framer-motion';
import { User, Clock, ExternalLink, PlayCircle } from 'lucide-react';

export default function FullStackDevelopment() {
  const syllabusData = [
    { week: "Week 1", title: "Introduction to Web Development", days: [
      "Day 1: Introduction to Web Development: A brief introduction to web development, how websites work, what a full-stack developer does. Intro to HTML—Structure and Syntax.",
      "Day 2: HTML Elements and CSS Basics: Workshop on detailed study of HTML elements will include attributes and structure. Introduction to CSS, Syntax, Selectors and Basic Properties for styling web pages.",
      "Day 3: Advanced HTML Tags and CSS Selectors: Advanced HTML tags should also be learned, taught about their uses, and the CSS selectors that include class, ID, attribute.",
      "Day 4: Responsive Web Design and Flexbox: Needless to say, responsive design is the essence of today's world. Thus, the basics of Responsive Web Design, its need, and how this can be done using media queries must be taught. Introduce students to the Flexbox layout in making responsive designs.",
      "Day 5: Project: Basic Website: Design and layout of a basic website. The website will be created using HTML and CSS. Hands-on in class exercise to put into practice all concepts learned so far."
    ]},
    { week: "Week 2", title: "Advanced HTML & CSS", days: [
      "Day 6: Semantic HTML and Advanced Forms: Why Semantic HTML for Accessibility and SEO; Semantic HTML: header, nav, footer, etc, Advanced Html forms: input types, validation, accessibility.",
      "Day 7: Flexbox and Grid Layouts: Deep dive into Flexbox for one-dimensional layouts. Introduction to CSS Grid for two-dimensional layouts with rows and column setup and building complex layouts.",
      "Day 8: CSS Animations and Transitions: Build dynamic user experiences w/ CSS Animations and Transitions—Creating keyframes, the supporting animation properties, and best practices to ensure smooth animations.",
      "Day 9: CSS Frameworks: Introduction to the Bootstrap framework and its grid system, components, and utilities. Quickly build responsive designs w/ Bootstrap.",
      "Day 10: SASS Basics and Project: Course on SASS as an introduction to CSS preprocessors. Learn about variables, nesting, mixins, and functions. Create a responsive web page with Bootstrap and SASS."
    ]},
    { week: "Week 3", title: "JavaScript Basics", days: [
      "Day 11: JavaScript Syntax and Basics: Get an introduction to JavaScript, its syntax, variables, data types, and the basic operators. Practice writing simple code in JavaScript.",
      "Day 12: Control Structures and Functions: The study of conditionals—if, else if, else—and loops—for, while. Introduction to functions, declaration, expression, scope of variables in JavaScript.",
      "Day 13: Objects and Arrays: An insight into the objects and arrays of JavaScript, their methods, and properties. Practice time in handling objects and arrays",
      "Day 14: DOM manipulation and Event Handling: Introduction to Document Object Model; selection and manipulation of DOM elements; handling events to create interactive web pages.",
      "Day 15: ES6 Features and Project: Using let, const, arrow functions, template literals, spread and rest operators in your code. Building an Interactive Webpage as a project."
    ]},
    { week: "Week 4", title: "Advanced JavaScript", days: [
      "Day 16: Asynchronous JavaScript—Callbacks and Promises: Understanding asynchronous , using callbacks, and the concept of promises in handling asynchronous operations.",
      "Day 17: Fetch API and HTTP Requests: Bringing in the Fetch API for making HTTP requests and how to handle responses; how to work with external APIs. Practical exercises on fetching data from APIs.",
      "Day 18: Async/Await and Error Handling: Using async/await syntax for cleaner asynchronous code. Best practices for error handling in asynchronous JavaScript.",
      "Day 19: JavaScript Modules: Introduction to JavaScript modules, importing and exporting modules, and building modular and maintainable code.",
      "Day 20: Building a Complex JavaScript Application: Putting it all together to build a complex JavaScript application. Reviewing the code, debugging, and finalizing the project."
    ]},
    { week: "Week 5", title: "Version Control", days: [
      "Day 21: Git Basics: Introduction to Version Control with Git: Understanding Repositories, Committing Changes, and Basic Git Commands.",
      "Day 22: GitHub Workflow: How to work with remote repositories on GitHub, the workflows, how to create pull requests, collaboration with others.",
      "Day 23: Branching and Merging: Understand how branching and merging work in Git. Resolution of the conflict and best practices in managing branches within Git.",
      "Day 24: Hands-on Git and GitHub Exercises: Practice Exercises with Git and GitHub in Version Control and Collaboration.",
      "Day 25: Final Project Version Control Integration: Integrate version control practices in a project, including project branching, merging, and collaboration around a shared codebase."
    ]},
    { week: "Week 6", title: "Frontend Frameworks", days: [
      "Day 26: React and JSX: Overview of the React framework, understanding JSX syntax, Setting up a react project.",
      "Day 27: React Components, State and Props: Creating and managing React components, Understanding state and props, Component life-cycle methods.",
      "Day 28: React Hooks: Details on React hooks, including useState, useEffect, and custom hooks in handling state and side effects.",
      "Day 29: React Router and Context API: Setting up routing in a React application using React Router, and managing global state with the Context API.",
      "Day 30: Building a React Application: Integrating all learned concepts to build a complete React application. Project work, code review and finalizing the project."
    ]},
    { week: "Week 7", title: "Backend Fundamentals", days: [
      "Day 31: Introduction to Node.js and Express.js: Setting up a Node.js environment, basics of Express.js in building a web server.",
      "Day 32: REST API Development: Building RESTful APIs using Express.js, understanding routing and handling different HTTP methods.",
      "Day 33: Middleware in Express: Understanding middleware functions in Express. js—making your own middleware and built-in middleware for a wide range of tasks",
      "Day 34: Creating a Simple Backend API: This will be the practical example to get hands-on experience in creating a simple backend API using Node.js and Express.js.",
      "Day 35: Final Project - Implementation of Backend API: Integrating all the concepts of the backend in building a fully functional API, reviewing codes, and debugging."
    ]},
    { week: "Week 8", title: "Databases", days: [
      "Day 36: SQL vs NoSQL and MongoDB Basics: Understand the difference between SQL and NOSQL databases. Introduction to MongoDB and its Key features.",
      "Day 37: CRUD Operations with MongoDB: Create, Read, Update and Delete operations on MongoDB shell with drivers.",
      "Day 38: Database Design in MongoDB: Understanding Schemas, Relationship and developing Data Models in MongoDB.",
      "Day 39: Mongoose Basics: Introduction to Mongoose, an ODM (Object Data Modeling) library for MongoDB, creating schemas and models..",
      "Day 40: Building a Full Stack Application with MongoDB: Integrating MongoDB with a Node.js backend to build a full stack application. Project work, code review, and finalizing the project."
    ]},
    { week: "Week 9", title: "Authentication", days: [
      "Day 41: JWT Basics and Implementation: Understanding JSON Web Tokens (JWT) for authentication, implementing JWT in a Node.js application.",
      "Day 42: Passport.js Overview: Describing the use of Passport.js- an authentication middleware and integration with different strategies for authentication.",
      "Day 43: OAuth Basics: Understanding the three-legged oauth protocol. Integrations and application of OAuth in third party authentication applications.",
      "Day 44: Secure Authentication Practices: Learning secure ways around security during authentication including password hashing, Api security, and session management.",
      "Day 45: Final Project- Authentication Integration: Integration of the authentication mechanisms in of a project. Code review and debugging."
    ]},
    { week: "Week 10", title: "Deployment", days: [
      "Day 46: Deployment with Heroku: Introduction to deploying applications in Heroku, setting environment variables, and management of deployments.",
      "Day 47: Deployment with Netlify: Introduction to deploying static sites, continuous deployment setups, and settings management.",
      "Day 48: CI/CD Pipelines: Continuous Integration setups and changing it to Continuous Deployment, understanding automated testing and deployment workflows.",
      "Day 49: Finalizing Deployment Strategies: Review of different deployment strategies, best practices of deployment, and troubleshoot different deployment problems.",
      "Day 50: Final Project - Full Deployment: Deploying a complete application, integrating CI/CD pipelines, syncing code with review comments, and finalizing the project."
    ]},
    { week: "Week 11", title: "Advanced Topics", days: [
      "Day 51: Introduction to GraphQL: Understanding the basics of GraphQL, setting up a GraphQL server, and writing basic queries and mutations",
      "Day 52: GraphQL Queries and Mutations: Writing complex queries and mutations, understanding resolvers in depth, and also integrating GraphQL with the backend server.",
      "Day 53: Websockets Basics: Introduction to Websockets, set up a Websockets server, and implement real-time communication in applications.",
      "Day 54: Serverless Architecture: Introduction to Serverless computing, set up serverless function and integrate with applications.",
      "Day 55: Building a Project on top of topics learnt: Integrate GraphQL, Websockets, and serverless architecture into the project, code review, and debugging."
    ]},
    { week: "Week 12", title: "Career Development: DevOps Practices", days: [
      "Day 56: Building and Managing Containers: Hands-on experience with building, managing and deploying of Docker containers in Dev, Test and Production environments.",
      "Day 57: Basics of Infrastructure as Code: introduction to Infrastructure as Code, tools such as Terraform, and how to manage infrastructure through code, best practices followed for IaC.",
      "Day 58: Capstone Project Planning: Plan and structure a capstone project integrating all learnt concepts, from front-end and back-end development to deployment and optimization.",
      "Day 59: Project Development: Develop the capstone project with full frontend and back-end integration and implementation of some of the advanced features.",
      "Day 60: Presentation: Feedback and Evaluation Presenting the Capstone; receive peer and instructor feedback and evaluate project according to predetermined set of criteria."
    ]}
  ];

  const referenceLinks = [
    "https://youtu.be/nu_pCVPKzTk?si=tUCDaOPB5jnawcAW",
    "https://youtu.be/NWnBxQjssvQ?si=izuHZ5z0Ifigt7AD",
    "https://youtu.be/PSBwX7C0RwA?si=jqlrBusagk2YRFIj"
  ];

  return (
    <>
      {/* TOP BLUE HEADING */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-linear-to-r from-blue-700 to-cyan-600 text-white py-20 text-center"
      >
        <h1 className="text-5xl md:text-5xl font-extrabold">FULL STACK DEVELOPMENT OUTLINE</h1>
      </motion.section>

      {/* COURSE INFO */}
      <section className="py-12 bg-gray-100">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Course Content / Lesson Plan</h2>
            <p className="text-2xl text-blue-700 font-semibold">Course Title: FULL STACK DEVELOPMENT</p>
            <p className="text-xl text-gray-700 mt-2 flex items-center justify-center gap-3">
              <Clock className="w-6 h-6" /> Duration: <span className="font-bold text-blue-700">3 Months</span>
            </p>
          </motion.div>
        </div>
      </section>

      {/* TRAINER BOX */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="inline-flex items-center gap-6 bg-linear-to-r from-blue-600 to-cyan-600 text-white p-8 rounded-3xl shadow-2xl"
          >
            <User className="w-16 h-16" />
            <div>
              <h3 className="text-2xl font-bold">Trainer Name</h3>
              <p className="text-3xl font-extrabold mt-2">Engr. Muhammad Ali</p>
              <p className="text-lg opacity-90">Senior Full Stack Developer | 12+ Years Experience</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SYLLABUS - TABLE FORMAT BOXES */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 space-y-12">
          {syllabusData.map((week, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-3xl shadow-xl overflow-hidden border-2 border-blue-100 hover:border-blue-400 transition-all"
            >
              <div className="bg-linear-to-r from-blue-600 to-cyan-600 text-white p-6">
                <h3 className="text-3xl font-extrabold">{week.week} - {week.title}</h3>
              </div>
              <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                {week.days.map((day, i) => (
                  <div key={i} className="flex gap-4 bg-gray-50 p-5 rounded-2xl border border-gray-200 hover:bg-blue-50 hover:border-blue-300 transition">
                    <span className="font-bold text-blue-700 text-lg whitespace-nowrap">{day.split(":")[0]}</span>
                    <p className="text-gray-800 leading-relaxed">
                      {day.includes(":") ? day.split(":").slice(1).join(":") : day}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* REFERENCE LINKS */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-4xl font-extrabold text-center mb-12 text-gray-800">Reference Links</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {referenceLinks.map((link, i) => (
              <motion.a
                key={i}
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.08 }}
                className="bg-linear-to-r from-blue-600 to-cyan-600 text-white p-8 rounded-3xl shadow-xl flex flex-col items-center text-center hover:shadow-2xl transition"
              >
                <PlayCircle className="w-16 h-16 mb-4" />
                <span className="font-bold text-lg">Watch Video {i + 1}</span>
                <ExternalLink className="w-6 h-6 mt-4" />
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* COPYRIGHT */}
      <footer className="bg-gray-900 text-white py-12 text-center">
        <p className="text-2xl font-bold">
          2025 © Copyright <span className="text-cyan-400">TECH-HUB</span>
          <br />
          And Design By <a href="https://jakba.com" className="text-cyan-400 font-bold hover:underline">Jakba.com</a>
        </p>
      </footer>
    </>
  );
}