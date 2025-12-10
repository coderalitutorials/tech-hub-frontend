// src/pages/ReactNative.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Smartphone, Clock, ExternalLink, PlayCircle, Sparkles, Code2 } from 'lucide-react';

const syllabusData = [
  { week: "Week 1", title: "Introduction to React Native", days: [
    "Day 1: Course Overview: Introduction to the course structure, goals, and what to expect",
    "Day 2: Setting Up Environment: Installing Node.js, React Native CLI, Android Studio, and Xcode",
    "Day 3: Introduction to React Native: Understanding the fundamentals and benefits of React Native",
    "Day 4: Basic Components: Learning about core components like View, Text, and Image",
    "Day 5: JSX Basics: Introduction to JSX syntax and its role in React Native"
  ]},
  { week: "Week 2", title: "Basic Concepts and Components", days: [
    "Day 1: Props and State: Understanding props and state management",
    "Day 2: Handling Events: Handling user inputs and events",
    "Day 3: Styling with StyleSheet: Applying styles using the StyleSheet object",
    "Day 4: Flexbox for Layout: Using Flexbox for layout design",
    "Day 5: Building a Simple App: Creating a basic React Native application"
  ]},
  { week: "Week 3", title: "Navigation and Data Management", days: [
    "Day 1: Introduction to React Navigation: Setting up navigation and creating a stack navigator",
    "Day 2: Passing Data Between Screens: Using navigation to pass data between screens",
    "Day 3: Fetching Data from APIs: Fetching and displaying data from external APIs",
    "Day 4: FlatList and SectionList: Implementing lists using FlatList and SectionList",
    "Day 5: Mid-Week Project: Developing a small project to apply learned concepts"
  ]},
  { week: "Week 4", title: "Advanced Components and Styling", days: [
    "Day 1: Custom Components: Creating and using custom components",
    "Day 2: Advanced Styling Techniques: Utilizing advanced styling techniques and responsive design",
    "Day 3: Handling Forms: Managing forms and user inputs effectively",
    "Day 4: Networking in React Native: Advanced techniques for networking and API calls",
    "Day 5: Debugging and Error Handling: Debugging React Native apps and handling errors"
  ]},
  { week: "Week 5", title: "State Management", days: [
    "Day 1: Introduction to Redux: Basics of Redux and its architecture",
    "Day 2: Integrating Redux with React Native: Setting up Redux in a React Native application",
    "Day 3: Redux Middleware: Using Redux Thunk for asynchronous actions",
    "Day 4: Context API: Managing global state with Context API",
    "Day 5: State Management Project: Implementing a small project using Redux and Context API"
  ]},
  { week: "Week 6", title: "Handling Media and Animations", days: [
    "Day 1: Image Handling: Working with images and Image component",
    "Day 2: Media Playback: Implementing audio and video playback",
    "Day 3: Animations Basics: Creating simple animations using Animated API",
    "Day 4: Advanced Animations: Building complex animations and transitions",
    "Day 5: Animation Project: Building a project with smooth animations"
  ]},
  { week: "Week 7", title: "Integrations and Native Modules", days: [
    "Day 1: Push Notifications: Setting up and handling push notifications",
    "Day 2: Integrating Third-Party Libraries: Using popular third-party libraries",
    "Day 3: Native Modules: Creating and integrating native modules",
    "Day 4: Accessing Device Features: Using camera, location, and other device features",
    "Day 5: Integration Project: Building a project with multiple integrations"
  ]},
  { week: "Week 8", title: "Testing and Performance Optimization", days: [
    "Day 1: Introduction to Testing: Basics of testing with Jest",
    "Day 2: Unit Testing: Writing and running unit tests",
    "Day 3: Integration Testing: Writing integration tests",
    "Day 4: Performance Optimization: Techniques to optimize React Native apps",
    "Day 5: Testing and Optimization Project: Developing a project focusing on performance"
  ]},
  { week: "Week 9", title: "Security and Deployment", days: [
    "Day 1: Security Best Practices: Implementing security in React Native apps",
    "Day 2: Authentication: Implementing authentication and authorization",
    "Day 3: Secure Storage: Managing secure storage of sensitive data",
    "Day 4: Continuous Integration: Setting up CI/CD pipelines",
    "Day 5: Deployment to App Stores: Steps to deploy to Apple App Store & Google Play Store"
  ]},
  { week: "Week 10", title: "Advanced Topics and Real-World Application", days: [
    "Day 1: Real-time Data: Implementing real-time data with WebSockets",
    "Day 2: Offline Capabilities: Building offline-first apps with data sync",
    "Day 3: Internationalization: Implementing i18n and localization",
    "Day 4: Accessibility: Ensuring app accessibility for all users",
    "Day 5: Real-World Application Project: Initiating a real-world project"
  ]},
  { week: "Week 11", title: "Final Project Development", days: [
    "Day 1: Project Planning: Detailed planning of the final project",
    "Day 2: Implementing Core Features: Coding the core features",
    "Day 3: Advanced Functionality: Adding advanced features",
    "Day 4: Testing and Debugging: Thorough testing and debugging",
    "Day 5: Project Review: Reviewing and refining based on feedback"
  ]},
  { week: "Week 12", title: "Capstone Project Completion", days: [
    "Day 1: Final Touches: Polishing and finalizing the capstone project",
    "Day 2: Deployment Preparation: Preparing the project for deployment",
    "Day 3: App Store Submission: Submitting the final project to app stores",
    "Day 4: Project Presentation: Presenting the capstone project to peers and mentors",
    "Day 5: Course Wrap-Up: Course summary, future learning, and career advice"
  ]}
];

const referenceLinks = [
  "https://youtu.be/hzzCveeczSQ?si=HNrlxuTb09PvvKZ1",
  "https://youtu.be/SqcY0GlETPk?si=HP8xOKa7BhnkuioH",
  "https://youtu.be/ur6I5m2nTvk?si=dP4Hx7061HVT9TnD"
];

export default function ReactNative() {
  return (
    <>
      {/* HERO - GREEN MOBILE THEME */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="bg-linear-to-br from-green-950 via-black to-emerald-900 text-white py-24 text-center"
      >
        <h1 className="text-5xl md:text-5xl font-extrabold leading-tight">
          REACT NATIVE <br />
          <span className="text-green-400">MOBILE APP DEVELOPMENT</span>
        </h1>
        <p className="mt-6 text-xl md:text-2xl font-light opacity-90">
          Build iOS & Android Apps with React in Just 3 Months
        </p>
        <Smartphone className="w-28 h-28 mx-auto mt-8 text-green-400 animate-bounce" />
      </motion.section>

      {/* COURSE INFO */}
      <section className="py-16 bg-linear-to-b from-black to-gray-900 text-white">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">COURSE CONTENT / LESSON PLAN</h2>
          <p className="text-3xl font-bold text-green-400">Course Title: React Native Mobile App Development</p>
          <p className="text-xl mt-6 flex items-center justify-center gap-3">
            <Clock className="w-8 h-8 text-green-400" />
            Duration: <span className="font-bold text-green-400">3 Months</span>
          </p>
        </div>
      </section>

      {/* TRAINER */}
      <section className="py-16 bg-black">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="inline-flex flex-col md:flex-row items-center gap-8 bg-linear-to-r from-green-900 to-emerald-800 text-white p-12 rounded-3xl shadow-2xl border-4 border-green-600"
          >
            <Code2 className="w-24 h-24 text-green-300" />
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-bold">Trainer Name</h3>
              <p className="text-4xl font-extrabold mt-2">Engr. Ali Raza</p>
              <p className="text-lg opacity-90 mt-2">React Native Expert | 8+ Years Mobile Dev | Published 20+ Apps</p>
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
              className="bg-linear-to-r from-gray-800 to-black rounded-3xl shadow-2xl overflow-hidden border-2 border-green-900 hover:border-green-500 transition-all"
            >
              <div className="bg-linear-to-r from-green-800 to-emerald-700 text-white p-8">
                <h3 className="text-3xl font-extrabold">{week.week}</h3>
                <h4 className="text-2xl font-bold mt-2">{week.title}</h4>
              </div>
              <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                {week.days.map((day, i) => (
                  <div key={i} className="flex gap-5 bg-gray-800/70 p-6 rounded-2xl border border-green-900/50 hover:bg-green-950/40 hover:border-green-500 transition-all duration-300">
                    <Sparkles className="w-8 h-8 text-green-400 shrink-0 mt-1" />
                    <div>
                      <span className="text-green-400 font-bold text-lg">{day.substring(0, day.indexOf(':'))}</span>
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
          <h2 className="text-4xl md:text-5xl font-extrabold text-center mb-16 text-green-400">Reference Links</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {referenceLinks.map((link, i) => (
              <motion.a
                key={i}
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -10 }}
                className="bg-linear-to-br from-green-900 to-emerald-800 text-white p-12 rounded-3xl shadow-2xl text-center hover:shadow-green-600/70 transition-all border-2 border-green-700"
              >
                <PlayCircle className="w-20 h-20 mx-auto mb-4" />
                <p className="font-bold text-xl">React Native Tutorial {i + 1}</p>
                <ExternalLink className="w-8 h-8 mx-auto mt-6" />
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-950 text-white py-16 text-center text-xl font-bold">
        <p>
          2024 © Copyright <span className="text-green-400">TECH-HUB</span>
          <br />
          And Design By <a href="https://jakba.com" className="text-green-400 hover:underline">Jakba.com</a>
        </p>
      </footer>
    </>
  );
}